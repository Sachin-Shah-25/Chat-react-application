import React, { useEffect, useRef } from 'react'

function SenderMsgCom({ data }) {
  const messagesEndRef = useRef(null);

   useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [data]);
  return (
    <div className='rounded'>
      <p className="rounded d-inline-block  bg-gray-700" style={{
        padding: '5px', minWidth: '70px',
        backgroundColor: data.find ? "yellow" : "",
        color: data.find ? "black" : ""
      }}>

        {data.msg}
        <span className='text-white d-block text-end' style={{
          fontSize: '0.6rem',
          marginTop: '1px',
          color: data.find ? "black" : ""
        }}>{data.chattime.split(":")[0] + ":" + data.chattime.split(":")[1] + " " + data.chattime.slice(-2)}</span>
      </p>
<div ref={messagesEndRef} />

    </div>
  )
}

export default SenderMsgCom
