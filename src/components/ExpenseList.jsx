import ExpenseItem from "./ExpenseItem";
import "./ExpenseList.css";

function ExpenseList({expenses,onDeleteExpense}) {
  
  if (!expenses.length) {
    return (
      <section className="expense-list">
        <h2>Expenses</h2>
        <p className="empty-message">No expenses added yet.</p>
      </section>
    );
  } 
  
  return (
    <section className="expense-list">
      <h2>Expenses</h2>
      {expenses.map((expense) => {
        return <ExpenseItem 
          key={expense.id}
          id = {expense.id}
          title = {expense.title}
          amount = {expense.amount}
          category = {expense.category}
          date = {expense.date}
          onDeleteExpense = {onDeleteExpense}
          
        />;
      })}
    
    </section>
  );
}

export default ExpenseList;