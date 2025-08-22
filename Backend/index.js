const express = require('express')
const app = express()
const cors = require('cors')
const dotenv = require('dotenv')
const webSocket = require('ws')
const path = require('path')
const authrouter = require('./AuthRouter/authRouter')
const { default: mongoose } = require('mongoose')
const cookieParser = require('cookie-parser')
const messagemodel = require('./Models/MessageModel')
const router = require('./AuthRouter/router')
const authModel = require('./Models/AuthModel')

dotenv.config()
app.use('/static', express.static(path.join(__dirname, 'static')))
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParser("AUUID"))

const option = {
    origin: process.env.ORIGIN,
    credentials: true
}
app.use(cors(option))


const server = new webSocket.Server({ port: 8001 })
server.on('connection', (socket) => {

    socket.on('message', async (message) => {
        const getData = JSON.parse(message)
        if(getData.type && getData.type==="date"){
            const getUserId=getData.getUser
            
            socket.send(JSON.stringify(getData.data))
            await authModel.findOneAndUpdate({_id:getUserId._id},{$set:{lasttime:getData.data.getDate,lastdate:getData.data.lastdate,lastmonth:getData.data.month}})
        }
        else {
            
            try {
                const saveMessage =new messagemodel({
                     msg:getData.msg,
                     uid:getData.uid,
                    senderId:getData.senderId,
                    receiverId:getData.receiverId,
                    imagefile:getData.imagefile
                })
              
                await saveMessage.save()
                socket.send(JSON.stringify(getData))
            } catch (error) {
                server.on('error', (err) => {
                    socket.send(err.message)
                })
            }
        }

    })



})

server.on('close', () => {
    console.log("Closed")
})





app.use("/api", authrouter)
app.use("/api/image",(req,res,next)=>{
     return next()
},authrouter)
app.use("/urll", (req,res,next)=>{
    next()
},router)
app.use((error, req, res,next) => {
    return res.status(error.status || 500).json({
        message: error.message || "Something Went wrong "
    })
})





mongoose.connect("").then(() => console.log("mongoose Connected")).catch((e) => console.log(e.message))
app.listen(8000, () => console.log("Server Start"))