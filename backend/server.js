const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

require("dotenv").config();
const connectDB = require("./config/db");
const messageRoutes = require("./routes/messageRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// connect DB
connectDB();

// routes
app.use("/messages", messageRoutes);

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

// socket
require("./socket/socket")(io);

server.listen(process.env.PORT, () => {
    console.log("Server running on port 5000");
});