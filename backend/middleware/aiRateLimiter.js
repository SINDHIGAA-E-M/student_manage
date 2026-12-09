import { rateLimit }from "express-rate-limit";
const aiRateLimiter = rateLimit({
    windowMs:1 * 60 *1000,
    limit:3,
    standardHeaders:true,
    legacyHeaders:false,
    message:{
        success:false,
        message:"Too many IP requests.please try again later."
    }
})
export default aiRateLimiter;