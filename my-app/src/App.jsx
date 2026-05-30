import { useState } from 'react'
import Header from './Component/Header'
import './App.css'
import Balance from './Component/Balance'
import Card from './Component/Balance-card'
import Input from './Component/Input'
import InputList from './Component/InputList'


function App() {
   const [transactions, setTransactions] = useState([])

   const addTransaction = (transaction) => {
    setTransactions([...transactions,transaction])
   }

   const calculateBalance =()=>{
    return transactions.reduce((acc,transaction)=> acc + transaction.amount,0)
   }

   const calculateIncome =()=>{
    return transactions
    .filter((transaction)=>transaction.amount > 0)
    .reduce((acc,transaction)=>acc + transaction.amount, 0)
   }

   const calculateExpense =()=>{
    return transactions
    .filter((transaction)=>transaction.amount < 0)
    .reduce((acc,transaction)=>acc + transaction.amount, 0)
   }
  return (
    <>
      <Header />
      <Balance balance={calculateBalance()} />
      <Card income={calculateIncome()} expense={calculateExpense()} />
      <Input addTransaction={addTransaction}/>
      <InputList transactions={transactions}/>
    </>
  )
}

export default App