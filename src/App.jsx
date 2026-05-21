import { useEffect, useState } from 'react'
import Navbar from './components/Navbar';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import TotalExpense from './components/TotalExpense';
import Category from './components/Category';

function App() {
  const [expenses,setExpenses]=useState(()=>{
    const savedExpenses=localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses): [];
  });
  const [category,setCategory]=useState("All");
  const [editingExpense,setEditingExpense]=useState(null);

  const filteredExpenses=category==="All" ? expenses : expenses.filter((expense)=>(expense.category===category));
  const totalExpenses=filteredExpenses.reduce((total,expense)=>(total+Number(expense.amount)),0);
  useEffect(()=>{
    localStorage.setItem("expenses",JSON.stringify(expenses));
  },[expenses]);

  function deleteExpense(id){
    const newExpenses=expenses.filter((expense)=>id!==expense.id);
    setExpenses(newExpenses)
  }

  return (
    <>
    <Navbar></Navbar>
    <ExpenseForm expenses={expenses} setExpenses={setExpenses} editingExpense={editingExpense} setEditingExpense={setEditingExpense}></ExpenseForm>
    <Category expenses={expenses} category={category} setCategory={setCategory}></Category>
    <ExpenseList expenses={filteredExpenses} deleteExpense={deleteExpense} editingExpense={editingExpense} setEditingExpense={setEditingExpense}></ExpenseList>
    <TotalExpense total={totalExpenses}></TotalExpense>
    </>
  )
}

export default App
