import React from 'react'
import "./Sidebar.css"
import purpleBox from '../images/purpleBox.png'
import moon from '../images/moon.png'
import profile from '../images/profile.png'

function Sidebar() {
   const handleToggleTheme = () => {
     document.body.classList.toggle("dark");
   };

  return (
    <div className="sidebar">
      <img className="purpleBox" src={purpleBox} alt="purple box" />
      <button className="light-dark" onClick={handleToggleTheme}>
        <img  className="moon" src={moon} alt="moon" />
      </button>
      <img className="profile" src={profile} alt="profile" />
    </div>
  );
}

export default Sidebar