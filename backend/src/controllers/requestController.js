import { supabase, supabaseAdmin } from "../config/supabase.js";

export const sendRequest = async (req, res) => {
  try {
    const { from_user_id, to_user_id, offer_skill, want_skill } = req.body;

    if (!from_user_id || !to_user_id || !offer_skill || !want_skill) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const { data, error } = await supabaseAdmin
      .from("connection_requests")
      .insert([
        {
          from_user_id,
          to_user_id,
          offer_skill,
          want_skill,
          status: "pending",
          created_at: new Date(),
        },
      ])
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const acceptRequest = async (req, res) => {
  try {
    const { id } = req.params;

    // First, get the request to find the user IDs
    const { data: requestData, error: fetchError } = await supabaseAdmin
      .from("connection_requests")
      .select("from_user_id, to_user_id")
      .eq("id", id)
      .single();

    if (fetchError) {
      return res.status(400).json({ error: fetchError.message });
    }

    // Get the emails for both users
    const { data: fromUserData, error: fromUserError } = await supabaseAdmin
      .from("profiles")
      .select("email")
      .eq("id", requestData.from_user_id)
      .single();

    const { data: toUserData, error: toUserError } = await supabaseAdmin
      .from("profiles")
      .select("email")
      .eq("id", requestData.to_user_id)
      .single();

    if (fromUserError || toUserError) {
      console.error("Error fetching user emails:", fromUserError || toUserError);
    }

    // Update the request with status accepted and emails
    const { data, error } = await supabaseAdmin
      .from("connection_requests")
      .update({
        status: "accepted",
        from_user_email: fromUserData?.email || null,
        to_user_email: toUserData?.email || null,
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

export const rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabaseAdmin
      .from("connection_requests")
      .update({
        status: "rejected",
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

export const getRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("connection_requests")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      return res.status(404).json({ error: "Request not found" });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSentRequests = async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabase
      .from("connection_requests")
      .select("*")
      .eq("from_user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getReceivedRequests = async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabase
      .from("connection_requests")
      .select("*")
      .eq("to_user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
