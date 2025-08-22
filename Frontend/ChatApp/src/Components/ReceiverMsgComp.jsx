import React, { useEffect, useRef } from 'react'

function ReceiverMsgComp({ data }) {
    const messagesEndRef = useRef(null);
    if(!data) return
   useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [data]);
  return (
    <div className='rounded'>
      <p className="rounded d-inline-block  bg-green-700" style={{
        padding: '5px', margin: '0', minWidth: '70px',
        backgroundColor: data.find ? "yellow" : "",
        color: data.find ? "white" : ""
      }}>

        {data.msg}
        <span className='text-white d-block text-end' style={{
          fontSize: '0.6rem',
          marginTop: '1px',

        }}>{data.chattime.split(":")[0] + ":" + data.chattime.split(":")[1] + " " + data.chattime.slice(-2)}</span>
      </p>
       <div ref={messagesEndRef} />
    </div>
  )
}

export default ReceiverMsgComp
