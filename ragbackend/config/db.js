import dns from "node:dns";
import mongoose from "mongoose";
dns.setServers(["8.8.8.8","8.8.4.4"]);
async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoDb Atlas Connected Successfully");
    }catch(error){
        console.log("Database Connection Failed");
        console.log(error.message);
        process.exit(1);
    }
};
export default connectDB;