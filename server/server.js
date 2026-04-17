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

  socket.on("join-room",(roomId)=>{
    socket.join(roomId);
    console.log(`User is connected with room ${roomId}`);
  })

  // receive offer
  socket.on("offer", ({offer,roomId}) => {
    console.log("backend: ",offer)
    socket.to(roomId).emit("offer", offer);
  });

  // receive answer
  socket.on("answer", ({data,roomId}) => {
    socket.to(roomId).emit("answer", data);
  });

  // receive ICE
  socket.on("ice", ({data,roomId}) => {
    socket.to(roomId).emit("ice", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});