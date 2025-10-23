const axios = require("axios");
const User = require("../models/User");

exports.generateChatCompletion = async (req, res) => {
  const { message } = req.body;

  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).json({
        message: "User not registered OR Token malfunctioned",
      });
    }

    const chats = user.chats.map(({ role, content }) => ({ role, content }));
    chats.push({ role: "user", content: message });

    user.chats.push({ role: "user", content: message });

    const apiKey = process.env.GEMINI_API_KEY;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        contents: [
          {
            role: "user",
            parts: chats.map((c) => ({ text: c.content })),
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const assistantReply = response.data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

    user.chats.push({ role: "assistant", content: assistantReply });
    await user.save();

    return res.status(200).json({ chats: user.chats });
  } catch (error) {
    console.error("Gemini API Error:", error.response?.data || error.message);
    res.status(500).json({
      message: error.message || "Something went wrong",
    });
  }
};



// all-chats
exports.sendChatsToUser = async (req, res, next) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);

    if (!user) {
      return res.status(401).send("User not registered OR Token malfunctioned");
    }

    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).send("Permissions didn't match");
    }

    return res.status(200).json({
      message: "OK",
      chats: user.chats
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "ERROR",
      cause: error.message,
    });
  }
};


// Delete Chats

exports.deleteChats = async (req, res, next) => {
  try {
    const userId = res.locals.jwtData?.id;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ message: "User not registered or token malfunctioned" });
    }

    if (user._id.toString() !== userId) {
      return res.status(403).json({ message: "Permission denied" });
    }

    user.chats = [];
    await user.save();

    return res.status(200).json({ message: "Chats deleted successfully" });
  } catch (error) {
    console.error("Error deleting chats:", error);
    return res.status(500).json({
      message: "Internal server error",
      cause: error.message,
    });
  }
};

