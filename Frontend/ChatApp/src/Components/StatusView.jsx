import React, { useEffect, useState } from 'react'

function StatusView({ status }) {
    const [getStatus,setStatus]=useState(null)

    useEffect(()=>{
        const makePath=`http://localhost:8000/static/images/${status.imagename}`
        setStatus(makePath)
    },[status.imagename])
    return (
        <div className='col-12  w-full h-full' style={{
             display:'flex',
                justifyContent:"center",
                flexDirection:"column",
                alignItems:'center'
        }}>
           
            <div className='col-6 border h-full'>
                <img src={getStatus && getStatus} className=' mx-auto w-full h-full object-contain' alt="" />
            </div>
        </div>
    )
}

export default StatusView
