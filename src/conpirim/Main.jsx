
import React from 'react'
import products from '../data/exsam.json'

const Main = () => {
  return (
    <div className="max-w-[1100px] m-auto">
      <div className='flex justify-between mb-20 items-center mt-[70px]'>
        <h1 className='text-[20px]'>Products</h1>
        <button className='border-[#00000080] border-1 pt-2 pb-2 pl-4 pr-4 text-[#000000] font-[500]'>Move All To Bag</button>
      </div>
      <div className="grid grid-cols-4 gap-7">

        {products.map((item) => {
          const oldPrice = item.aksiya
            ? Math.round(item.price / (1 - parseInt(item.aksiya) / 100) / 10) * 10
            : null

          return (
            <div key={item.id} className="w-full">

             
              <div className="relative bg-[#f5f5f5] rounded-t-md h-[205px] flex items-center justify-center">

                {item.aksiya && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-2 rounded">
                    -{item.aksiya}
                  </span>
                )}

                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-contain p-5"
                />
              </div>

              <button className="w-full bg-black text-white h-10 flex items-center justify-center gap-3 rounded-b-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21"
                  height="21"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
                  <circle cx="10" cy="21" r="1" />
                  <circle cx="18" cy="21" r="1" />
                </svg>
                Add To Cart
              </button>

              <h2 className="text-[15px] font-medium mt-4 truncate">
                {item.name}
              </h2>

              <div className="flex items-center gap-3 mt-2">
                <span className="text-red-500 font-medium">
                  ${item.price}
                </span>

                {oldPrice && (
                  <span className="text-gray-400 line-through text-sm">
                    ${oldPrice}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 mt-2">
                <div className="flex text-[#FFAD33] text-xl">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>
                      {star <= Math.round(item.reting) ? '★' : '☆'}
                    </span>
                  ))}
                </div>

                <span className="text-gray-500 text-sm ml-2">
                  (65)
                </span>
              </div>

            </div>
          )
        })}

      </div>
    </div>
  )
}

export default Main
