import { supabase, supabaseAdmin } from "../config/supabase.js";

export const getProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: user, error: userError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", id)
      .single();

    if (userError) {
      return res.status(404).json({ error: "User not found" });
    }

    // Get user's skills
    const { data: skills, error: skillError } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", id);

    if (skillError) {
      return res.status(400).json({ error: skillError.message });
    }

    // compute activity stats
    // accepted connection requests involving this user
    const { data: acceptedRequests } = await supabase
      .from("connection_requests")
      .select("from_user_id,to_user_id")
      .or(`from_user_id.eq.${id},to_user_id.eq.${id}`)
      .eq("status", "accepted");

    // connections: unique other users from accepted requests
    const connectionSet = new Set();
    acceptedRequests.forEach((r) => {
      if (r.from_user_id === id) connectionSet.add(r.to_user_id);
      else connectionSet.add(r.from_user_id);
    });
    const connectionsCount = connectionSet.size;

    // total exchanges = number of accepted requests
    const exchangesCount = acceptedRequests.length;

    // messages with other users
    const { data: msgs } = await supabase
      .from("messages")
      .select("sender_id,receiver_id")
      .or(`sender_id.eq.${id},receiver_id.eq.${id}`);

    const messageSet = new Set();
    msgs.forEach((m) => {
      if (m.sender_id === id && m.receiver_id) messageSet.add(m.receiver_id);
      if (m.receiver_id === id && m.sender_id) messageSet.add(m.sender_id);
    });
    const messagesCount = messageSet.size;

    res.json({
      ...user,
      offering: skills.filter((s) => s.type === "offering"),
      learning: skills.filter((s) => s.type === "learning"),
      stats: {
        connections: connectionsCount,
        exchanges: exchangesCount,
        messages: messagesCount,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, bio, profilePicture } = req.body;

    const { data, error } = await supabaseAdmin
      .from("profiles")
      .update({
        full_name: fullName,
        bio,
        profile_picture: profilePicture,
        updated_at: new Date(),
      })
      .eq("id", id)
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const searchBySkill = async (req, res) => {
  try {
    const { skill, type } = req.query;

    if (!skill) {
      return res.status(400).json({ error: "Skill parameter required" });
    }

    // Search for users with the skill
    let query = supabase
      .from("skills")
      .select("user_id")
      .ilike("name", `%${skill}%`);

    if (type) {
      query = query.eq("type", type);
    }

    const { data: skillData, error: skillError } = await query;

    if (skillError) {
      return res.status(400).json({ error: skillError.message });
    }

    const userIds = [...new Set(skillData.map((s) => s.user_id))];

    // Get profiles for these users
    const { data: profiles, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .in("id", userIds);

    if (profileError) {
      return res.status(400).json({ error: profileError.message });
    }

    // Enrich with skills data
    const enrichedProfiles = await Promise.all(
      profiles.map(async (profile) => {
        const { data: skills } = await supabase
          .from("skills")
          .select("*")
          .eq("user_id", profile.id);

        return {
          ...profile,
          offering: skills.filter((s) => s.type === "offering"),
          learning: skills.filter((s) => s.type === "learning"),
        };
      })
    );

    res.json(enrichedProfiles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const { data: profiles, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .range(offset, offset + limit - 1);

    if (profileError) {
      return res.status(400).json({ error: profileError.message });
    }

    // Enrich with skills
    const enrichedProfiles = await Promise.all(
      profiles.map(async (profile) => {
        const { data: skills } = await supabase
          .from("skills")
          .select("*")
          .eq("user_id", profile.id);

        return {
          ...profile,
          offering: skills.filter((s) => s.type === "offering"),
          learning: skills.filter((s) => s.type === "learning"),
        };
      })
    );

    res.json(enrichedProfiles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
