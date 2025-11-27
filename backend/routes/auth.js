const express = require("express");
const bcrypt = require("bcryptjs");
const supabase = require("../utils/supabase");
const { createToken } = require("../middleware/auth");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name || !role) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    if (!["donor", "receiver", "volunteer"].includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const { data, error } = await supabase.from("users").insert({
      email,
      password_hash: passwordHash,
      name,
      role,
    });

    if (error) {
      if (error.code === "23505") {
        return res.status(409).json({ error: "Email already registered" });
      }
      throw error;
    }

    const { data: userData } = await supabase
      .from("users")
      .select("id, email, name, role")
      .eq("email", email)
      .maybeSingle();

    const token = createToken(userData.id, userData.email, userData.role);

    res.status(201).json({
      token,
      user: userData,
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ error: "Registration failed" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const { data: userData, error } = await supabase
      .from("users")
      .select("id, email, name, role, password_hash")
      .eq("email", email)
      .maybeSingle();

    if (!userData) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      userData.password_hash
    );

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = createToken(userData.id, userData.email, userData.role);

    const { password_hash, ...userWithoutPassword } = userData;

    res.json({
      token,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

module.exports = router;
