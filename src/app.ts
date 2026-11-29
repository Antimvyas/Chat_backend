import express from "express"
import cors from "cors"
import UserRoute from "./routes/user.route"
import chatRouter from "./routes/chat.route"
const app = express()
app.use(cors())
app.use(express.json())
app.use("/user",UserRoute)
app.use("/chat",chatRouter)
app.get('/', (_req,res) => {
    res.json({
        message:"i working on these port"
    })
    
})

export default app;