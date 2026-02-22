import { supabase, supabaseAdmin } from "../config/supabase.js";

export const addSkill = async (req, res) => {
  try {
    const { user_id, name, type, category_id } = req.body; // type: 'offering' or 'learning'

    if (!user_id || !name || !type) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Check for duplicate skill (case-insensitive)
    const { data: existingSkills, error: checkError } = await supabaseAdmin
      .from("skills")
      .select("id, name")
      .eq("user_id", user_id)
      .eq("type", type);

    if (checkError) {
      console.error("🔴 Skill Check Error:", checkError);
      return res.status(400).json({ error: "Failed to check existing skills" });
    }

    // Check if skill already exists (case-insensitive comparison)
    const skillExists = existingSkills.some(
      (skill) => skill.name.toLowerCase() === name.toLowerCase()
    );

    if (skillExists) {
      return res.status(400).json({
        error: `You already have "${name}" in your ${type === "offering" ? "teaching" : "learning"} skills`,
      });
    }

    const { data, error } = await supabaseAdmin
      .from("skills")
      .insert([
        {
          user_id,
          name: name.trim(),
          category_id: category_id || null,
          type,
          created_at: new Date(),
        },
      ])
      .select();

    if (error) {
      console.error("🔴 Skill Insert Error:", error);
      return res.status(400).json({ error: error.message });
    }

    console.log("✓ Skill added:", data[0]);
    res.status(201).json(data[0]);
  } catch (error) {
    console.error("🔴 Add Skill Error:", error);
    res.status(500).json({ error: error.message || "Failed to add skill" });
  }
};

export const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabaseAdmin
      .from("skills")
      .delete()
      .eq("id", id);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: "Skill deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserSkills = async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", userId);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      offering: data.filter((s) => s.type === "offering"),
      learning: data.filter((s) => s.type === "learning"),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("skill_categories")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) {
      console.error("🔴 Categories Fetch Error:", error);
      return res.status(400).json({ error: error.message });
    }

    console.log("✓ Categories fetched:", data.length);
    res.json(data);
  } catch (error) {
    console.error("🔴 Get Categories Error:", error);
    res.status(500).json({ error: error.message || "Failed to fetch categories" });
  }
};
