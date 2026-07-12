import "./expenseItem.css"

function ExpenseItem({id,title, amount, category, date, onDeleteExpense}) {
  return (
    <div className="expense-item">
        <div className="expense-details">
            <h3>{title}</h3>
            <p>Catagory: {category}</p>
            <p>Date: {date}</p>
        </div>
        <div className="expense-actions">
            <h2>₹{amount}</h2>

            <button className="edit-btn">
                Edit
            </button>
            <button className="del-btn"
                onClick={()=>onDeleteExpense(id)}
            >
                Delete
            </button>
        </div>
    </div>
  )
}

export default ExpenseItem