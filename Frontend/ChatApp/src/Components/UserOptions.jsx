import React, { useContext } from 'react'
import User from './User'
import { AppContext } from '../ContProvider/ContextProvider'

function UserOptions() {
  const {allUser}=useContext(AppContext)
  return (
    <div className=' overflow-hidden overflow-y-auto' style={{height:"100%"}}>
      {
        allUser.length!=0
        ? 
        allUser.map((elem,id)=>{
          return <User key={id} userdetail={elem}  ></User>
        })

        : ""
      }
    </div>
  )
}

export default UserOptions
