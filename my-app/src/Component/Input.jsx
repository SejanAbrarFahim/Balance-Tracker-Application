import React, { useState } from 'react'



export default function Input({addTransaction}) {
  const [text,setText] = useState("");
  const [amount , setAmount] = useState("");
  const handelSubmit = (e) =>{
    e.preventDefault();

    if(text === "" || amount === 0)return ;
    addTransaction({id : Math.random(),text,amount: +amount});
    setText("");
    setAmount("")
  }

  return(
    <>
     <section className="mt-10  mx-auto">
           <form onSubmit={handelSubmit} >
             <div className="flex flex-col md:flex-row items-center justify-center gap-3">
               <input type="text" onChange={(e)=> setText(e.target.value)} value={text} placeholder="Please Add Transaction Data" className="border-2 border-gray-300 bg-gray-800 text-white placeholder:text-gray-400 px-2 py-1 rounded-lg outline-none focus:ring-2 focus:ring-green-500 focus:border-blue-500 w-[70%] md:w-[45%] lg:w-[30%] xl:w-[20%]" />
              <input type="number" value={amount} onChange={(e)=> setAmount(e.target.value)}  placeholder="Enter expense description" className="border-2 border-gray-300 bg-gray-800 text-white placeholder:text-gray-400 px-2 py-1 rounded-lg outline-none focus:ring-2 focus:ring-green-500 focus:border-blue-500 w-[70%] md:w-[45%] lg:w-[30%] xl:w-[20%]" />
             </div>
             <div className="flex items-center justify-center mt-4">
              <button  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">Add Transaction</button>
            </div> 
              
            </form> 
                    
         </section>
    </>
  )
}
