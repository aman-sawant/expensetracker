import { useState,useEffect } from "react"

function ExpenseForm({expenses,setExpenses,editingExpense,setEditingExpense}){
    const [expense,setExpense]=useState({
        title:"",
        amount:0,
        category:""
    });

    useEffect(()=>{
        if(editingExpense){
            setExpense({
                title:editingExpense.title,
                amount: editingExpense.amount,
                category: editingExpense.category
            });
        }
    },[editingExpense]);

    function handleChange(e){
        e.preventDefault();
        setExpense({...expense,[e.target.name]:e.target.value});
    }
    function handleSubmit(e){
        e.preventDefault();
        if(
        expense.title.trim() === "" ||
        expense.amount === "" ||
        Number(expense.amount) <= 0
        ){
            alert("Enter valid data");
            return;
        }
        if(editingExpense){
            const updatedExpense=expenses.map(
                (item)=>{
                    if(item.id===editingExpense.id){
                        return {...editingExpense,...expense};
                    }
                    return item;
                }
            );
            setEditingExpense(null);
            setExpenses(updatedExpense);
        }
        else{
            const newExpense={
                id:Date.now(),
                ...expense
            }
            setExpenses([...expenses,newExpense]);
        }
        setExpense({title:"",
        amount:0,
        category:""});
    }
    return(
        <div>
            <form onSubmit={(handleSubmit)}>
                <input type="text" 
                name="title" 
                value={expense.title} 
                id="" 
                onChange={handleChange}/>
                <input type="text" 
                name="amount" 
                value={expense.amount} 
                id="" 
                onChange={handleChange}/>
                <input type="text" 
                name="category" 
                value={expense.category} 
                id="" 
                onChange={handleChange}/>
                <button type="submit">
                    {
                        editingExpense ? "Update" : "Submit"
                    }
                </button>
            </form>
        </div>
    )
}
export default ExpenseForm;