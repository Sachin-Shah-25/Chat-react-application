import React, { useContext} from 'react'

import ReceiverMsgComp from "./ReceiverMsgComp";
import SenderMsgCom from "./SenderMsgCom";
import { AppContext } from '../ContProvider/ContextProvider';
import SendImageView from './SendImageView';

function ChatSection() {
  const { getPrevChat, getUser,getFilterChat } = useContext(AppContext)
  if (!getUser || !getPrevChat) {
    return
  }
  
  return (
    <div className='overflow-hidden overflow-y-auto border-red-700' id='inner_chat' style={{  backgroundColor: "white",padding:"8px 10px",paddingBottom:'0px',minHeight:"80vh"}}  >
      {
        getFilterChat.length != 0
          ? getFilterChat.map((messageBy,id) => {
            if (messageBy.uid != getUser.uid) {
              if (messageBy.imagefile) {

                return <div key={id} className='d-flex justify-start mt-5'>
                  <SendImageView  data={messageBy} />
                </div>
              }
              else {
                return <div key={id} className="d-flex justify-start mt-5">
                  <ReceiverMsgComp  data={messageBy} ></ReceiverMsgComp>
                </div>

              }

            }
            else {
              if (messageBy.imagefile) {

                return <div key={id} className='d-flex justify-end mt-5 '>
                  <SendImageView data={messageBy} />
                </div>
              }
              else {
                return <div key={id} className="d-flex justify-end mt-5">
                  <SenderMsgCom data={messageBy} ></SenderMsgCom>
                </div>

              }

            }

          })
          : ""
      }


    </div>
  )
}

export default ChatSection
