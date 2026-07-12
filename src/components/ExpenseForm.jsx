import "./ExpenseForm.css";
import { useState } from "react";

function ExpenseForm({onAddExpense}) {

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category,setCategory] = useState("");
    const [date,setDate] = useState("");
    const[error,setError] = useState("")

    const handleSubmit = (e) => {

        e.preventDefault();

         if(!title||!amount||!category||!date)
         {
            setError("All fields are required.")
            return;
         }

       const expense = {
            id:crypto.randomUUID(),
            title,
            amount,
            category,
             date
        }
       
       onAddExpense(expense);
       setTitle('');
       setAmount('');
       setCategory('');
       setDate('');
       setError('');
};
  return (
     
    <section className = 'expense-form-container'>
        <h2>Add New Expense</h2>
       
        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit}>
            <div className='form-group'>
                <label>Expense Title</label>
                <input
                    type='text'
                    placeholder='enter expense title'
                    value={title}
                    onChange={(e)=> setTitle(e.target.value)}/>
            </div>

            <div className='form-group'>
                <label>Amount</label>
                <input 
                    type='number'
                    placeholder='enter amount'
                    value={amount}
                    onChange={(e)=> setAmount(e.target.value)}/>
            </div>

            <div className='form-group'>
                <label>Category</label>
                <select value={category} onChange={(e)=> setCategory(e.target.value)}>
                    <option value=''>select a category</option>
                    <option value='Food'>Food</option>
                    <option value='Travel'>Travel</option>
                    <option value='bills'>Bills</option>
                    <option value='shopping'>Shopping</option>
                    <option value='other'>Other</option>
                </select>
            </div>

            <div className='form-group'>
                <label>date</label>
                <input 
                    type='date'
                    value={date}
                    onChange={(e)=> setDate(e.target.value)}/>
            </div>

            <button type='submit'>Add Expense</button>

            
        </form>
        <p>{title}</p>

    </section>
  )
}

export default ExpenseForm