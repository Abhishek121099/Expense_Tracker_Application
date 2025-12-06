import { useState } from 'react';
import './ExpenseItem.css';

const ExpenseItem = ({ expense, onDelete }) => {
  const [showReceipt, setShowReceipt] = useState(false);

  const getCategoryColor = (category) => {
    const colors = {
      Food: 'green',
      Travel: 'blue',
      Shopping: 'purple',
      Bills: 'orange',
      Other: 'gray'
    };
    return colors[category] || 'gray';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Food: '🍔',
      Travel: '✈️',
      Shopping: '🛍️',
      Bills: '📄',
      Other: '📦'
    };
    return icons[category] || '📦';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="expense-item">
      <div className="expense-info">
        <div className="expense-title">
          <span className="category-icon">{getCategoryIcon(expense.category)}</span>
          {expense.title}
        </div>
        <div className="expense-details">
          <span className={`category-badge ${getCategoryColor(expense.category).toLowerCase()}`}>
            {expense.category}
          </span>
          <span className="expense-date">{formatDate(expense.date)}</span>
        </div>
        {expense.note && (
          <div className="expense-note">
            <span className="note-icon">📝</span>
            <span className="note-text">{expense.note}</span>
          </div>
        )}
        {expense.receipt && (
          <div className="receipt-section">
            <button
              type="button"
              className="view-receipt-btn"
              onClick={() => setShowReceipt(!showReceipt)}
            >
              <span className="receipt-icon">📷</span>
              {showReceipt ? 'Hide Receipt' : 'View Receipt'}
            </button>
            {showReceipt && (
              <div className="receipt-modal" onClick={() => setShowReceipt(false)}>
                <div className="receipt-modal-content" onClick={(e) => e.stopPropagation()}>
                  <button
                    className="close-receipt-btn"
                    onClick={() => setShowReceipt(false)}
                    aria-label="Close receipt"
                  >
                    ×
                  </button>
                  <img src={expense.receipt} alt="Receipt" className="receipt-image" />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="expense-amount">
        ${expense.amount.toFixed(2)}
      </div>
      <button 
        className="delete-btn"
        onClick={() => onDelete(expense.id)}
        aria-label="Delete expense"
      >
        ×
      </button>
    </div>
  );
};

export default ExpenseItem;

