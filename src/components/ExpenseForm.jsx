import { useState } from 'react';
import './ExpenseForm.css';

const ExpenseForm = ({ onAddExpense }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
    note: '',
    receipt: null
  });
  const [errors, setErrors] = useState({});
  const [receiptPreview, setReceiptPreview] = useState(null);

  const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          receipt: 'Please select an image file'
        }));
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          receipt: 'File size must be less than 5MB'
        }));
        return;
      }

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          receipt: reader.result
        }));
        setReceiptPreview(reader.result);
      };
      reader.readAsDataURL(file);
      
      // Clear any previous errors
      if (errors.receipt) {
        setErrors(prev => ({
          ...prev,
          receipt: ''
        }));
      }
    }
  };

  const handleRemoveReceipt = () => {
    setFormData(prev => ({
      ...prev,
      receipt: null
    }));
    setReceiptPreview(null);
    // Reset file input
    const fileInput = document.getElementById('receipt');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be a positive number';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const expense = {
      id: Date.now().toString(),
      title: formData.title.trim(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: formData.date,
      note: formData.note.trim(),
      receipt: formData.receipt
    };

    onAddExpense(expense);

    // Reset form
    setFormData({
      title: '',
      amount: '',
      category: 'Food',
      date: new Date().toISOString().split('T')[0],
      note: '',
      receipt: null
    });
    setReceiptPreview(null);
    setErrors({});
    // Reset file input
    const fileInput = document.getElementById('receipt');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>Add New Expense</h2>
      
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Lunch, Groceries"
          className={errors.title ? 'error' : ''}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount *</label>
        <input
          type="number"
          id="amount"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="0.00"
          step="0.01"
          min="0.01"
          className={errors.amount ? 'error' : ''}
        />
        {errors.amount && <span className="error-message">{errors.amount}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="category">Category *</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="date">Date *</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={errors.date ? 'error' : ''}
        />
        {errors.date && <span className="error-message">{errors.date}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="note">Note (Optional)</label>
        <textarea
          id="note"
          name="note"
          value={formData.note}
          onChange={handleChange}
          placeholder="Add any additional notes about this expense..."
          rows="3"
          className="form-textarea"
        />
      </div>

      <div className="form-group">
        <label htmlFor="receipt">Receipt Photo (Optional)</label>
        <div className="file-upload-container">
          <input
            type="file"
            id="receipt"
            name="receipt"
            accept="image/*"
            onChange={handleFileChange}
            className="file-input"
          />
          <label htmlFor="receipt" className="file-label">
            <span className="file-icon">📷</span>
            <span className="file-text">
              {receiptPreview ? 'Change Photo' : 'Choose Receipt Photo'}
            </span>
          </label>
          {errors.receipt && <span className="error-message">{errors.receipt}</span>}
        </div>
        {receiptPreview && (
          <div className="receipt-preview">
            <img src={receiptPreview} alt="Receipt preview" />
            <button
              type="button"
              className="remove-receipt-btn"
              onClick={handleRemoveReceipt}
              aria-label="Remove receipt"
            >
              ×
            </button>
          </div>
        )}
      </div>

      <button type="submit" className="submit-btn">
        <span>Add Expense</span>
      </button>
    </form>
  );
};

export default ExpenseForm;

