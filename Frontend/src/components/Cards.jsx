import React from 'react'

function Cards(item) {
  console.log(item);
  return (
    <>
    <div className='mt-20 my-10 p-3'>
        <div className="card bg-base-100 w-94 shadow-xl 
            hover:scale-105 transition-transform duration-200">
  <figure>
    <img
      src={item.item.image}
      alt="Book" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {item.item.name}
      <div className="badge badge-secondary">{item.item.category}</div>
    </h2>
    <p>{item.item.title}</p>
    
    <div className="card-actions justify-between">
      <div className="badge border border-black  text-black bg-transparent">
  ${item.item.price}
</div>

     <div
  className="badge border border-black text-black bg-transparent cursor-pointer
             hover:bg-pink-500 hover:text-white hover:border-pink-500
             transform hover:scale-110
             transition-all duration-300"
>
  Buy Now
</div>


    </div>
  </div>
</div>
    </div>
    </>
  )
}

export default Cards