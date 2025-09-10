import React from 'react'
import style from "./card.module.css"

const Card = ({email, phone, name, address}) => {
  return (
    <div>
        <div className={style.cardLayout}>
            <h2>{name}</h2> 
            <p>{email}</p>
            <p>{phone}</p>
            <p>{address}</p>
        </div>
    </div>
  )
}

export default Card