import { useContext, useEffect, useState } from 'react'
import Container from './Components/Container'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import StatusViewComp from './Components/StatusViewComp'
import { AppContext } from './ContProvider/ContextProvider'

function Home() {
const {showStatus} = useContext(AppContext)
  const navigate = useNavigate()
  useEffect(() => {
    if (!Cookies.get("AUUID")) {
      navigate("/signin")
    }
  })
  return (
    <div style={{ width: '100%', height:"100vh",position:'relative',top:'0',left:'0' }} className='' >
      <Container></Container>
      {
        showStatus
        ? <StatusViewComp></StatusViewComp>
        : ""
      }
      

    </div>
  )
}

export default Home
