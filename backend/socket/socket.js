const { saveMessage } = require("../controllers/messageController");

module.exports = (io) => {
    io.on("connection", (socket) => {
        console.log("User connected:", socket.id);

        // register user
        socket.on("register", (userId) => {
            socket.join(userId);
        });

        // send message
        socket.on("send_message", async ({ senderId, receiverId, message }) => {

            // 1. save in DB
            await saveMessage({ senderId, receiverId, message });

            // 2. send to receiver
            io.to(receiverId).emit("receive_message", {
                senderId,
                message
            });
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });
};