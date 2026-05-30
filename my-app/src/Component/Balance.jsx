import React from 'react'
import taka from "../assets/taka.svg"

function Balance({ balance }) {
  return (
    <>
      <div className="flex items-center justify-center mt-10 border-gray-400 border-2 rounded-xl w-[40%] xl:w-[20%] py-3 mx-auto">
         <img src={taka} alt="Taka" className="w-[20%] " />
         <h1 className=" ml-2 md:ml-4 font-bold text-sm md:text-lg xl:text-2xl text-gray-300">Balance: <span>{balance}</span></h1>
      </div>
    </>
  )
}

export default Balance