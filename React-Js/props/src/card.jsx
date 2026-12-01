import React from 'react'

const Card = (props) => {
  return (
    <div className='Container'>
        <img src={props.img} />
       <h3>{props.User}</h3>
    </div>
  )
}

export default Card