const Message = require("../models/message");

// save message (used by socket)
const saveMessage = async ({ senderId, receiverId, message }) => {
    return await Message.create({
        senderId,
        receiverId,
        message
    });
};

// get chat history (used by API)
const getMessages = async (req, res) => {
    try {
        const { user1, user2 } = req.params;

        const messages = await Message.find({
            $or: [
                { senderId: user1, receiverId: user2 },
                { senderId: user2, receiverId: user1 }
            ]
        }).sort({ createdAt: 1 });

        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { saveMessage, getMessages };