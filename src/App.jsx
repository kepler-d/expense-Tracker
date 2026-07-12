import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseItem from "./components/ExpenseItem";
import ExpenseList from "./components/ExpenseList";
import Navbar from "./components/Navbar";
import Summary from "./components/Summary";

function App() {
  const[expenses,setExpenses] = useState([]);

  const addExpense =(expense)=>{
    setExpenses([...expenses,expense]);
  }

  const deleteExpense =(id)=>{
      setExpenses((prevExpenses)=>
      prevExpenses.filter((expense) => expense.id !== id )
    )
  }

  return (
    <div>
      <Navbar/>
       <Summary />
      <ExpenseForm onAddExpense={addExpense}/>
      <ExpenseList expenses = {expenses}
        onDeleteExpense={deleteExpense}
      />
    </div>
  );
}

export default App;