const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const PORT = process.env.PORT || 5000;
const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

let users = {};

io.on("connection", (socket) => {
  console.log("Utilizador conectado:", socket.id);

  socket.on("send-location", (data) => {
    users[socket.id] = data;
    io.emit("users-update", users);
  });

  socket.on("disconnect", () => {
    delete users[socket.id];
    io.emit("users-update", users);
  });
});




server.listen(PORT, () => {
  console.log("Servidor rodando na porta", PORT);
});