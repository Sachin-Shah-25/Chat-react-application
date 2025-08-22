import React, { useContext, useEffect, useState } from 'react'
import UserHeader from './UserHeader'
import ChatSection from './ChatSection'
import { AppContext } from '../ContProvider/ContextProvider'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'

function Chat() {
  const { getUser, activeUser, setpreview, preview, getChatsfun } = useContext(AppContext)
  const navigate = useNavigate()
  const [getMsg, setMsg] = useState("")



  const setOnChangeMsgFun = (e) => {
    if (e.key === "Enter") {
      submitFun(e)
    }
  }

  const submitFun = async (e) => {
    e.preventDefault()
    if (!getUser) {
      toast.error("Please Login Again ")
      navigate("/signin")
    }
    if (!activeUser) {
      toast.error("Something went wrong Not Seletec")
      return
    }
    let ws;
    if (preview) {
      const formData = new FormData(e.target)
      const res = await axios.post("http://localhost:8000/urll/sendfile", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })
      const resData = await res.data

      ws = new WebSocket("ws://localhost:8001")
      ws.onopen = () => {
        const sendFormatData = {
          "senderId": getUser._id,
          "receiverId": activeUser._id,
          "msg": getMsg,
          "uid": getUser.uid,
          "imagefile": resData.imagename

        }
        ws.send(JSON.stringify(sendFormatData))
      }
    }

    else {
      ws = new WebSocket("ws://localhost:8001")
      ws.onopen = () => {
        const sendFormatData = {
          "senderId": getUser._id,
          "receiverId": activeUser._id,
          "msg": getMsg,
          "uid": getUser.uid,
          "imagefile": ""

        }
        ws.send(JSON.stringify(sendFormatData))
      }
    }
    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data)
      if (data.error || !data) {
        alert(data.error)
        return
      }
      if (data) {
        getChatsfun(false)
      }
      else {
        toast.error("Something went wrong")
      }

      return
    }
    ws.onerror = (e) => {
      console.log("error ", e)
    }
    ws.onclose = () => {
      console.log("Close")

    }
    setMsg("")
    setpreview(null)
  }
  const sendFileFun = (e) => {
    const createImageUrl = URL.createObjectURL(e)
    setpreview(createImageUrl)
  }

  useEffect(() => {
    if (activeUser._id == getUser._id) {
      return
    }
  }, [activeUser])
  return (
    <div className='col-12  overflow-hidden' style={{ height: "100%" }}>
      <UserHeader />

      <div className='border-red overflow-y-auto' style={{ height: '80vh' }} >
        <ChatSection></ChatSection>

      </div>
      <div className=' bg-green-950 col-12 rounded border-rounded position-sticky bottom-0'>
        {
          preview && <div style={{
            height: '220px',
            width: '100%',
            paddingRight: '20px'
          }}>

            <img src={preview} className='' style={{ height: '220px', width: '220px', float: 'right' }} alt="" />
          </div>
        }
        <form action="#" onSubmit={(e) => submitFun(e)} encType='multipart/form-data'>

          <input onKeyDown={(e) => setOnChangeMsgFun(e)} onChange={(e) => setMsg(e.target.value)}
            value={getMsg} type="text" name='msg' className='col-10 px-3 py-3' placeholder='Some Text....' style={{ height: "100%", display: 'inline-block' }} />

          <input type="file" className='d-none' onChange={(e) => { sendFileFun(e.target.files[0]) }} name="imagefile" id="sendfiles" style={{ height: "100%" }} />

          <label htmlFor='sendfiles' className="fa-solid fa-file cursor-pointer"></label>

          <label htmlFor='sendfiles' className="fa-solid fa-video ms-3 cursor-pointer"></label>
          <button type='submit'>
            <i className="ms-4 cursor-pointer fa-solid fa-paper-plane "></i>
          </button>
        </form>
      </div>
    </div>
  )
}

export default Chat
