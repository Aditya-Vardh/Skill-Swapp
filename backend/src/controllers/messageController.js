import { supabase, supabaseAdmin } from "../config/supabase.js";

export const sendMessage = async (req, res) => {
  try {
    const { connection_request_id, message_text } = req.body;
    const senderId = req.user.id;

    if (!connection_request_id || !message_text) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Verify the user is part of this connection request
    const { data: request, error: requestError } = await supabaseAdmin
      .from("connection_requests")
      .select("from_user_id, to_user_id")
      .eq("id", connection_request_id)
      .single();

    if (requestError || !request) {
      return res.status(404).json({ error: "Request not found" });
    }

    if (
      senderId !== request.from_user_id &&
      senderId !== request.to_user_id
    ) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    // determine the receiver (the other participant in the request)
    const receiverId =
      senderId === request.from_user_id
        ? request.to_user_id
        : request.from_user_id;

    const { data, error } = await supabaseAdmin
      .from("messages")
      .insert([
        {
          connection_request_id,
          sender_id: senderId,
          receiver_id: receiverId,
          message_text,
          is_read: false,
          created_at: new Date(),
        },
      ])
      .select();

    if (error) {
      console.error("Message insert error:", error);
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json(data[0]);
  } catch (error) {
    console.error("Send message error:", error);
    res.status(500).json({ error: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { requestId } = req.params;
    const userId = req.user.id;

    // Verify user is part of this request
    const { data: request, error: requestError } = await supabaseAdmin
      .from("connection_requests")
      .select("from_user_id, to_user_id")
      .eq("id", requestId)
      .single();

    if (requestError || !request) {
      return res.status(404).json({ error: "Request not found" });
    }

    if (
      userId !== request.from_user_id &&
      userId !== request.to_user_id
    ) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("connection_request_id", requestId)
      .order("created_at", { ascending: true });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    console.error("Get messages error:", error);
    res.status(500).json({ error: error.message });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.user.id;

    // Verify message belongs to user
    const { data: message, error: messageError } = await supabaseAdmin
      .from("messages")
      .select("receiver_id")
      .eq("id", messageId)
      .single();

    if (messageError || !message) {
      return res.status(404).json({ error: "Message not found" });
    }

    if (userId !== message.receiver_id) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const { data, error } = await supabaseAdmin
      .from("messages")
      .update({ is_read: true })
      .eq("id", messageId)
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data[0]);
  } catch (error) {
    console.error("Mark as read error:", error);
    res.status(500).json({ error: error.message });
  }
};
