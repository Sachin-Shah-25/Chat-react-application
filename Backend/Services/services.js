const multer=require('multer')
const jwt=require('jsonwebtoken')

const verifyToken=(req,res,next)=>{
    const getToken=req.cookies[process.env.TOKEN_KEY]
    if(!getToken){
        return next({
                message:"Please Login Again",
                status:401
            })
    }
    const getUser=jwt.verify(getToken,process.env.MY_KEY)
    req.user=getUser
    return next()
}

const storage=multer.diskStorage({
    filename:(req,file,cb)=>{
         const getType=file.mimetype.split("/")
        const createname=`${Date.now()}.${getType[1]}`
        return cb(null,createname)
    },
    destination:(req,file,cb)=>{
        return cb(null,"static/images")
    }
    
})

const storage2=multer.diskStorage({
    filename:(req,file,cb)=>{
        const getType=file.mimetype.split("/")
        const createname=`${Date.now()}.${getType[1]}`
        return cb(null,createname)
    },
    destination:(req,file,cb)=>{
        return cb(null,"static/imageFile")
    }
    
})


const upload=multer({storage})
const uploadImageFile=multer({storage:storage2})

module.exports={verifyToken,upload,uploadImageFile}