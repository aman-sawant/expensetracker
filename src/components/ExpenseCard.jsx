function ExpenseCard({expense,deleteExpense,editingExpense,setEditingExpense}){
    return(
        <div>
            <p>{expense.title}</p>
            <p>{expense.amount}</p>
            <p>{expense.category}</p>
            <button type="button" onClick={()=>deleteExpense(expense.id)}>Delete</button>
            <button type="button" onClick={()=>setEditingExpense(expense)}>Edit</button>
        </div>
    );
}
export default ExpenseCard;