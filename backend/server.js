import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import dotenv from "dotenv";
dotenv.config();
import socketAuth from "./middleware/socketAuth.js";


import app from "./app.js";
import connectDB from "./config/db.js"
import { createServer } from "node:http";
import { Server } from "socket.io";

const PORT = process.env.PORT || 5000;

const server = createServer(app);   

const io = new Server(server,{
    cors:{
        origin:process.env.CLIENT_URL,credentials : true
    }
 
    })

     io.use(socketAuth);
     io.on("connection",(socket)=>{
        console.log("User connected",socket.id);

        socket.on("disconnect",()=>{
            console.log("user disconnected");
        });
});
async function startServer() {
    await connectDB();
    

    server.listen(PORT,"0.0.0.0",()=>{
       console.log(`Server is running on port ${PORT}`);
    });
}
startServer();