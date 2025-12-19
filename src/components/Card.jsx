import React from 'react'

const Card = (props) => {
  return (
    <div>
       <a href={props.item.url} target='_blank'>
        <div className='h-40 w-44  mb-5 rounded-xl'>
      <img className='h-full w-full object-cover ' src={props.item.download_url} alt="" />
      </div>
        <h2 className='font-bold text-md'>{props.item.author}</h2>
        </a>
    </div>
  )
}

export default Card