import React, { useContext, useEffect } from 'react'
import Chat from './Chat'
import UserProfileComp from './UserProfileComp'
import UserOptions from './UserOptions'

import { AppContext } from '../ContProvider/ContextProvider'
import Bio from './Bio'

function Container() {
  const { activeUser, showUserProfile } = useContext(AppContext)
    useEffect(() => {
    const changeScreenSizeFun = () => {
      
      if (window.innerWidth < 1200) {
        alert("Upgradation pending for small device");
        
      }
    };
    window.addEventListener("resize", changeScreenSizeFun);
    changeScreenSizeFun();
    return () => window.removeEventListener("resize", changeScreenSizeFun);
  }, []);
  return (
    <div className='row ms-0 container-fluid ' style={{ width: "100%", height: "100%", justifyContent: 'space-between' }}>
      <div className="col-3 g-1 overflow-y-auto">
        <UserOptions />
      </div>

      <div className="col-8 g-0 border-red-600 p-2" id='container' style={{ height: "99vh" }}>
        {activeUser && !showUserProfile ? (
          <Chat />
        ) : showUserProfile && activeUser ? (
          <UserProfileComp />
        ) : (
          <Bio />
        )}
      </div>

    </div>
  )
}

export default Container
