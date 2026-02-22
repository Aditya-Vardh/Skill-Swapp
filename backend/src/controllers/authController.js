import { supabase, supabaseAdmin } from "../config/supabase.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { email, password, fullName } = req.body;

    if (!email || !password || !fullName) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) {
      console.error("🔴 Supabase Auth Error:", authError);
      return res.status(400).json({ error: authError.message });
    }

    console.log("✓ User created in Supabase Auth:", authData.user.id);

    // Create user profile in database using admin client
    const { data, error } = await supabaseAdmin
      .from("profiles")
      .insert([
        {
          id: authData.user.id,
          email,
          full_name: fullName,
          created_at: new Date(),
        },
      ])
      .select();

    if (error) {
      console.error("🔴 Database Error:", error);
      return res.status(400).json({ error: error.message });
    }

    console.log("✓ User profile created:", data[0]);

    const token = jwt.sign(
      { id: authData.user.id, email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      user: data[0],
      token,
      auth: authData,
    });
  } catch (error) {
    console.error("🔴 Register Catch Error:", error);
    res.status(500).json({ error: error.message || "Registration failed" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    // Sign in with Supabase
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      console.error("🔴 Supabase Login Error:", authError);
      return res.status(401).json({ error: authError.message });
    }

    console.log("✓ User logged in:", authData.user.id);

    // Get user profile - handle case where profile doesn't exist yet
    const { data: userData, error: userError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", authData.user.id);

    if (userError) {
      console.error("🔴 Profile Fetch Error:", userError);
      return res.status(400).json({ error: userError.message });
    }

    // If no profile exists yet, create a basic one
    if (!userData || userData.length === 0) {
      const { data: newProfile, error: createError } = await supabaseAdmin
        .from("profiles")
        .insert([
          {
            id: authData.user.id,
            email,
            full_name: email.split("@")[0],
            created_at: new Date(),
          },
        ])
        .select();

      if (createError) {
        console.error("🔴 Profile Creation Error:", createError);
        return res.status(400).json({ error: createError.message });
      }

      const token = jwt.sign(
        { id: authData.user.id, email },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      return res.json({
        user: newProfile[0],
        token,
        auth: authData,
      });
    }

    const token = jwt.sign(
      { id: authData.user.id, email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      user: userData[0],
      token,
      auth: authData,
    });
  } catch (error) {
    console.error("🔴 Login Catch Error:", error);
    res.status(500).json({ error: error.message || "Login failed" });
  }
};

export const logout = async (req, res) => {
  try {
    await supabase.auth.signOut();
    res.json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("🔴 Logout Error:", error);
    res.status(500).json({ error: error.message || "Logout failed" });
  }
};
