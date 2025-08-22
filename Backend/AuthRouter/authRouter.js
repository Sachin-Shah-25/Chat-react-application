const express=require('express')
const { registerUser, loginUser,getAllUser, bioUpdateFun,myProfileFun ,sessionUpdateFun,profileUpdateFun, statusUpdate, getAllStatusFun} = require('../Auth/auth')
const { verifyToken, upload } = require('../Services/services')
const authrouter=express.Router()


authrouter.post("/signup",upload.none(),registerUser)
authrouter.post("/signin",upload.none(),loginUser)
authrouter.get("/all",verifyToken,getAllUser)

authrouter.get("/profile",verifyToken,myProfileFun)

authrouter.get("/sessionupdate",verifyToken,sessionUpdateFun)

authrouter.post("/profileupdate",(req,res,next)=>{
    return next()
},upload.single("profileimage"),verifyToken,profileUpdateFun)

authrouter.post("/bio",upload.none(),verifyToken,bioUpdateFun)

authrouter.post("/status",verifyToken,upload.array("files"),statusUpdate)
authrouter.get("/status",verifyToken,getAllStatusFun)


module.exports=authrouter


