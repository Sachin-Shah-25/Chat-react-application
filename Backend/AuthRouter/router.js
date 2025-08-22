const { getLastestMessageFun, sendFileFun,allChatsFun } = require('../Controllers/Controller')
const { verifyToken, uploadImageFile, upload } = require('../Services/services')

const router=require('express').Router()



router.post("/find-latest",(req,res,next)=>{
    next()
},verifyToken,getLastestMessageFun)
router.post("/sendfile",verifyToken,uploadImageFile.single("imagefile"),sendFileFun)
router.get("/all",verifyToken,allChatsFun)



module.exports=router