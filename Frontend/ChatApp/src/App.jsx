import React, { useContext, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import Signup from './Signup'
import SignIn from './SignIn'
import { ToastContainer } from 'react-toastify';
import axios from 'axios'
import { AppContext } from './ContProvider/ContextProvider'
function App() {
  const { getUser, getUserFun } = useContext(AppContext)
window.addEventListener("resize",()=>{
  return
})
  useEffect(() => {
    getUserFun()
    const returnDate = () => {

        const currentDate = Date.now()
        const d = new Date(currentDate)
      var hours = d.getHours()
      var minutes = d.getMinutes()
      var getDate = ""
      if (hours > 12) {
        minutes = minutes < 10 ? "0" + minutes : minutes
        getDate = `${hours - 12}:${minutes} PM`
      }
      else if (hours == 12) {
        minutes = minutes < 10 ? "0" + minutes : minutes
        getDate = `${minutes} minutes ago`
      }
      else {
        getDate = getDate = `${hours}:${minutes} AM`
      }
      return {getDate,"lastdate":d.getDate(),"month":d.getMonth()}
    }


    const ws = new WebSocket("ws://localhost:8001")
    ws.onopen =async () => {
      let user = getUser
      if (!user) {
        const res=await axios.get("http://localhost:8000/api/profile",{withCredentials:true})
        const data=res.data.res
        user=data
      }
      const dateStr = JSON.stringify({ "type": "date", "data": returnDate(), getUser:user })
      ws.send(dateStr)
      setInterval(() => {
        const d = returnDate()
        const intervalStr = JSON.stringify({ "type": "date", "data": d, getUser: user })

        ws.send(intervalStr)

      }, 5000)
    }
    ws.onmessage = (msg) => {
    }
    ws.onclose = (close) => {
    }

    return () => ws.close()
  }, [])
  return (
    <BrowserRouter>
      <Routes>
        <Route path='' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<SignIn />} />
      </Routes>
      <ToastContainer position='top-right' />
    </BrowserRouter>
  )
}

export default App
