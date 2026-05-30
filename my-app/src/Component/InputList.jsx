import React from 'react'

function InputList({ transactions }) {
  return (
    <>
      <ul className={`w-[78%] mx-auto mt-10 rounded-lg overflow-hidden ${transactions.length > 0 ? 'border border-blue-800' : ''}`}>
        {
          transactions.map((transaction) => (
            <li className={`p-2 ${transaction.amount > 0 ? "bg-gray-400 border border-b-gray-300" : "bg-red-100 border border-b-red-400"}` }>
              {transaction.text}
              <span className='float-right' >{transaction.amount}</span>
            </li>
          ))
        }
      </ul>
    </>
  )
}

export default InputList