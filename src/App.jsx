import { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseFilter from './components/ExpenseFilter';
import ExpenseSummary from './components/ExpenseSummary';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Load expenses from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses');
    if (savedExpenses) {
      try {
        const parsed = JSON.parse(savedExpenses);
        setExpenses(parsed);
      } catch (error) {
        console.error('Error parsing expenses from localStorage:', error);
      }
    }
  }, []);

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  // Filter expenses based on category and search term
  useEffect(() => {
    let filtered = expenses;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(expense => expense.category === selectedCategory);
    }

    // Filter by search term (search in title and note)
    if (searchTerm.trim()) {
      filtered = filtered.filter(expense => {
        const titleMatch = expense.title.toLowerCase().includes(searchTerm.toLowerCase());
        const noteMatch = expense.note && expense.note.toLowerCase().includes(searchTerm.toLowerCase());
        return titleMatch || noteMatch;
      });
    }

    // Sort by date (newest first)
    filtered = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));

    setFilteredExpenses(filtered);
  }, [expenses, selectedCategory, searchTerm]);

  const handleAddExpense = (expense) => {
    setExpenses(prev => [...prev, expense]);
  };

  const handleDeleteExpense = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setExpenses(prev => prev.filter(expense => expense.id !== id));
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Expense Tracker</h1>
      </header>

      <main className="app-main">
        <div className="left-panel">
          <ExpenseForm onAddExpense={handleAddExpense} />
          <ExpenseSummary expenses={expenses} />
        </div>

        <div className="right-panel">
          <ExpenseFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          <ExpenseList
            expenses={filteredExpenses}
            onDeleteExpense={handleDeleteExpense}
          />
        </div>
      </main>
    </div>
  );
}

export default App;

