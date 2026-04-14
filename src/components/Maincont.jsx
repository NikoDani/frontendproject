import React from 'react'
import './Maincont.css'
import image from '../images/image.png'
import purpleBox from '../images/purpleBox.png'

function Maincont() {
return (
  <>
    <div className="img-container">
      <img className="img" src={image} alt="Empty" />
      <h1 className="empty">There is nothing here</h1>
      <h3 className="advice">
        <br /> Create an invoice by <br /> clicking the New Invoice button and
        get started
      </h3>
    </div>
  </>
);
}

export default Maincont