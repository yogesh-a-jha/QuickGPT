import express, { urlencoded } from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './configs/db.js';
import userRouter from './routes/user.route.js';
import chatRouter from './routes/chat.route.js';
import messageRouter from './routes/message.route.js';
import creditRouter from './routes/credit.route.js';
import { stripeWebhooks } from './controllers/stripeWebhook.controller.js';

const app = express();

await connectDB();

//stripe webhook
app.post('/api/stripe',express.raw({type:'application/json'}),stripeWebhooks)

//middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

//routes
app.get('/',(req,res)=>{
    res.send('server is live');
})

app.use('/api/user',userRouter)
app.use('/api/chat',chatRouter)
app.use('/api/message',messageRouter)
app.use('/api/credit',creditRouter)



const PORT = process.env.PORT || 3000;

app.listen(PORT,(req,res)=>{
    console.log(`Server is running on port: ${PORT}`)
})
