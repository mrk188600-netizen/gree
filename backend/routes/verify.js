const express = require("express");
const supabase = require("../utils/supabase");

const router = express.Router();

router.get("/:eventId", async (req, res) => {
  try {
    const { eventId } = req.params;

    const { data: verificationEvent, error } = await supabase
      .from("verification_events")
      .select(
        `
        *,
        donation:donation_id(id, title, donor_id, category, quantity_lbs, status)
      `
      )
      .eq("verification_code", eventId)
      .maybeSingle();

    if (!verificationEvent) {
      return res.status(404).json({ error: "Verification event not found" });
    }

    if (error) throw error;

    const verified = verificationEvent.verified_at !== null;
    const dataHash = verificationEvent.data_hash || null;
    const txHash = verificationEvent.tx_hash || null;

    res.json({
      eventId: verificationEvent.verification_code,
      donationId: verificationEvent.donation_id,
      donation: verificationEvent.donation,
      eventType: verificationEvent.event_type,
      verified,
      scheduledFor: verificationEvent.scheduled_for,
      verifiedAt: verificationEvent.verified_at,
      dataHash,
      txHash,
      notes: verificationEvent.notes,
      message: verified
        ? "Donation verified and recorded"
        : "Pending verification",
    });
  } catch (error) {
    console.error("Verify event error:", error);
    res.status(500).json({ error: "Failed to fetch verification data" });
  }
});

router.post("/:eventId/verify", async (req, res) => {
  try {
    const { eventId } = req.params;
    const { dataHash, notes } = req.body;

    const { data: verificationEvent, error: fetchError } = await supabase
      .from("verification_events")
      .select("*")
      .eq("verification_code", eventId)
      .maybeSingle();

    if (!verificationEvent) {
      return res.status(404).json({ error: "Verification event not found" });
    }

    if (verificationEvent.verified_at !== null) {
      return res
        .status(400)
        .json({ error: "This event has already been verified" });
    }

    // TODO blockchain: recordDonation(verificationEvent.donation_id, dataHash)
    // This is where we would call the blockchain to record this verification
    // For now, we just generate a mock tx hash
    const mockTxHash = `0x${Math.random().toString(16).slice(2)}`;

    const { data: updated, error: updateError } = await supabase
      .from("verification_events")
      .update({
        verified_at: new Date().toISOString(),
        data_hash: dataHash,
        tx_hash: mockTxHash,
        notes,
      })
      .eq("id", verificationEvent.id)
      .select()
      .single();

    if (updateError) throw updateError;

    res.json({
      message: "Verification recorded successfully",
      event: updated,
      txHash: mockTxHash,
    });
  } catch (error) {
    console.error("Record verification error:", error);
    res.status(500).json({ error: "Failed to record verification" });
  }
});

module.exports = router;
