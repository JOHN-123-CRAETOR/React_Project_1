import React from "react";
import profilePic from './assets/profile pic.jpg'

function Card(){



  return(<div className="card">
          <img src={profilePic} alt="My profile picture" className="pic"/>
          <h2 className="name">John Boateng</h2>
          <p className="dis">I am a senior web || software developer</p>
         </div>)
}

export default Card