import ExpenseItem from './ExpenseItem';
import './ExpenseList.css';

const ExpenseList = ({ expenses, onDeleteExpense }) => {
  if (expenses.length === 0) {
    return (
      <div className="expense-list empty">
        <p>No expenses found. Add your first expense above!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      <h2>Expense List</h2>
      <div className="expenses-container">
        {expenses.map(expense => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDelete={onDeleteExpense}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;

