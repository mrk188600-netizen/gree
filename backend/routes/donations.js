const express = require("express");
const supabase = require("../utils/supabase");
const { verifyToken } = require("../middleware/auth");
const multer = require("multer");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

function generateVerificationCode() {
  return "VC-" + Math.random().toString(36).substring(2, 11).toUpperCase();
}

router.get("/", async (req, res) => {
  try {
    const { status, limit = 50, offset = 0 } = req.query;

    let query = supabase.from("donations").select("*");

    if (status) {
      query = query.eq("status", status);
    }

    const { data: donations, error } = await query
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    res.json({ donations });
  } catch (error) {
    console.error("Get donations error:", error);
    res.status(500).json({ error: "Failed to fetch donations" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { data: donation, error } = await supabase
      .from("donations")
      .select(
        `
        *,
        donor:donor_id(id, name, email, role),
        claims:claims(id, receiver_id, status, claimed_at),
        verification_events:verification_events(id, event_type, status, verified_at, verification_code)
      `
      )
      .eq("id", id)
      .maybeSingle();

    if (!donation) {
      return res.status(404).json({ error: "Donation not found" });
    }

    if (error) throw error;

    res.json(donation);
  } catch (error) {
    console.error("Get donation error:", error);
    res.status(500).json({ error: "Failed to fetch donation" });
  }
});

router.post("/", verifyToken, upload.single("image"), async (req, res) => {
  try {
    const { title, category, quantity_lbs, unit, expiry_date, location, notes } =
      req.body;
    const userId = req.user.id;

    if (
      !title ||
      !category ||
      !quantity_lbs ||
      !expiry_date ||
      !location
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    let imageUrl = null;

    if (req.file) {
      try {
        const filename = `donations/${userId}/${Date.now()}-${req.file.originalname}`;
        const { error: uploadError } = await supabase.storage
          .from("donations")
          .upload(filename, req.file.buffer, {
            contentType: req.file.mimetype,
          });

        if (uploadError) throw uploadError;

        const {
          data: { publicUrl },
        } = supabase.storage.from("donations").getPublicUrl(filename);

        imageUrl = publicUrl;
      } catch (uploadErr) {
        console.error("Image upload error:", uploadErr);
      }
    }

    const { data: donation, error } = await supabase
      .from("donations")
      .insert({
        donor_id: userId,
        title,
        category,
        quantity_lbs: parseFloat(quantity_lbs),
        unit: unit || "lbs",
        expiry_date,
        location,
        notes,
        image_url: imageUrl,
        status: "available",
      })
      .select()
      .single();

    if (error) throw error;

    const verificationCode = generateVerificationCode();

    await supabase.from("verification_events").insert({
      donation_id: donation.id,
      event_type: "pickup",
      verification_code: verificationCode,
      scheduled_for: new Date(expiry_date).toISOString(),
    });

    res.status(201).json({
      message: "Donation created successfully",
      donation,
    });
  } catch (error) {
    console.error("Create donation error:", error);
    res.status(500).json({ error: "Failed to create donation" });
  }
});

router.post("/:id/claim", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const receiverId = req.user.id;

    const { data: donation, error: fetchError } = await supabase
      .from("donations")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (!donation) {
      return res.status(404).json({ error: "Donation not found" });
    }

    if (donation.status !== "available") {
      return res
        .status(400)
        .json({ error: "Donation is no longer available for claiming" });
    }

    const { data: existingClaim } = await supabase
      .from("claims")
      .select("*")
      .eq("donation_id", id)
      .eq("receiver_id", receiverId)
      .maybeSingle();

    if (existingClaim) {
      return res.status(400).json({ error: "You have already claimed this donation" });
    }

    const { data: claim, error: claimError } = await supabase
      .from("claims")
      .insert({
        donation_id: id,
        receiver_id: receiverId,
        status: "pending",
      })
      .select()
      .single();

    if (claimError) throw claimError;

    await supabase
      .from("donations")
      .update({ status: "claimed" })
      .eq("id", id);

    res.status(201).json({
      message: "Donation claimed successfully",
      claim,
    });
  } catch (error) {
    console.error("Claim donation error:", error);
    res.status(500).json({ error: "Failed to claim donation" });
  }
});

module.exports = router;
