import React from 'react'
import "./Box.css"
function Box(props) {
  return (
    <div>
        <img src={props.img} alt="" />
        <h4>{props.matin}</h4>
        <p>{props. matin2}</p>
    </div>
  )
}

export default Box;