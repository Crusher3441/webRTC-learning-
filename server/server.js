const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.get('/',(req,res)=>{
    res.send("server is running")
})

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // receive offer
  socket.on("offer", (data) => {
    socket.broadcast.emit("offer", data);
  });

  // receive answer
  socket.on("answer", (data) => {
    socket.broadcast.emit("answer", data);
  });

  // receive ICE
  socket.on("ice", (data) => {
    socket.broadcast.emit("ice", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});