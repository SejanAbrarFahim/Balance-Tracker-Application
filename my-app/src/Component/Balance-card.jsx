import React from 'react'
import expenses from "../assets/expenses.svg"
import Income from "../assets/income.svg"
import taka from "../assets/taka.svg"

function Card({ income, expense }) {
  return (
    <>
    <section className="flex flex-row text-white gap-10 mt-10 justify-center">
                <div className="w-[40%] 2xl:w-[25%] border-2 border-gray-300 rounded-xl">
                    <div className="m-2 lg:m-4 flex items-center">
                        <img src={Income} alt="income" className="w-[20%] "/>
                        <h1 className=" ml-2 md:ml-4 font-bold text-sm md:text-lg xl:text-2xl text-gray-300">Total income</h1>
                    </div>
                    <div className="flex justify-center items-center">
                        <img src={taka} alt="Taka" className="w-[20%] " />
                        <h1 className="font-bold text-lg lg:text-3xl xl:text-5xl">{income}</h1>
                    </div>
                     
                </div>
                <div className="w-[40%] 2xl:w-[25%] border-2 border-gray-300 rounded-xl">
                    <div className="m-2 lg:m-4 flex items-center">
                        <img src={expenses} alt="Expenses" className="w-[20%] " />
                        <h1 className=" ml-2 md:ml-4 font-bold text-sm md:text-lg xl:text-2xl text-gray-300">Total expenses</h1>
                    </div>
                    <div className="flex justify-center items-center">
                        <img src={taka} alt="Taka" className="w-[20%] " />
                        <h1 className="font-bold text-lg lg:text-3xl xl:text-5xl">{expense}</h1>
                    </div>
                     
                </div>
             </section>
    </>
  )
}

export default Card