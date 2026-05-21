import { useState } from 'react';
import ExpenseCard from './ExpenseCard';
function ExpenseList({expenses,deleteExpense,editingExpense,setEditingExpense}){
    return(
        <div>
            {
                expenses.length==0 ?
                "No Expenses" :
                expenses.map((expense)=>(
                    <ExpenseCard key={expense.id} expense={expense} deleteExpense={deleteExpense} editingExpense={editingExpense} setEditingExpense={setEditingExpense}/>
                ))
            }
        </div>
    );
}
export default ExpenseList;