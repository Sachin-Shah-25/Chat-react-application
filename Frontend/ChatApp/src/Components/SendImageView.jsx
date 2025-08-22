import React, { useEffect, useRef, useState } from 'react'
import user1 from '../assets/user1.png'

function SendImageView({data}) {
  const [getImage,setImage]=useState(user1)
  const [getVideo,setVideo]=useState(null)
    const messagesEndRef = useRef(null);
  
  
  useEffect(()=>{
    
    if(data.imagefile){
      const check=data.imagefile.slice()
      const ext=check.split(".")
      const imagepath=`http://localhost:8000/static/imageFile/${data.imagefile}`
      if(ext[1]==="mp4"){
        setVideo(imagepath)
      }
      else {
        setImage(imagepath)

      }
    }
  })

  useEffect(()=>{

    messagesEndRef.current ? messagesEndRef.current.scrollIntoView({behavior:"smooth"}) : ""

  },[data])
  return (
     <div className='rounded border' style={{width:"200px",height:'300px'}}>
      {
        getVideo
        ?  <video src={getVideo} autoPlay={false} controls style={{height:"100%",width:"100%", objectFit:"cover" }} ></video>

        :  <img src={getImage}  style={{width:'100%',height:'240px',objectFit:'cover'}} alt="" />
      }
     
     
    <div className='rounded mt-2'>
      <p className="rounded d-inline-block  bg-gray-700" style={{
        padding:'5px',
        margin:'0',
        marginTop:'0px',
        minWidth:'70px',
        width:'100%',
        backgroundColor: data.find ? "yellow":"",
        color: data.find ? "black":""
        }}>

       {data.msg}
      <span className='text-white d-block text-end' style={{
        fontSize:'0.6rem',
        marginTop:'1px',
        marginBottom:"0px"
        }}>{data.chattime.split(":")[0]+":"+data.chattime.split(":")[1]+" "+data.chattime.slice(-2)}</span>
      </p>
    </div>
      <div ref={messagesEndRef} />
    </div>
  )
}

export default SendImageView
