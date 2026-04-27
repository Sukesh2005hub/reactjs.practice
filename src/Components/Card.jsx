import React from 'react'


const Card = (Props) => {
    console.log(Props.name)
    console.log(Props.age)
  return (
  <div className='card'>
    <h1>{Props.name} - {Props.age}</h1>
    <p>{Props.content}</p>
    <button>View profile</button>
    </div>
  )
}

export default Card
