# 💰 Expense Tracker

A simple and clean Expense Tracker application built with React. Track your expenses, categorize them, and view spending statistics with data persistence using localStorage.

## ✨ Features

- **Add Expenses**: Create new expenses with title, amount, category, and date
- **Expense List**: View all expenses in a clean card layout
- **Delete Expenses**: Remove expenses with confirmation
- **Filter by Category**: Filter expenses by category (Food, Travel, Shopping, Bills, Other)
- **Search**: Search expenses by title
- **Statistics Summary**: View total expenses and category-wise breakdown
- **Visual Charts**: Pie chart showing category distribution (using Recharts)
- **LocalStorage**: All data persists after page refresh

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
src/
  components/
    ExpenseForm.jsx      # Form to add new expenses
    ExpenseList.jsx      # List of all expenses
    ExpenseItem.jsx      # Individual expense item
    ExpenseFilter.jsx    # Filter and search controls
    ExpenseSummary.jsx  # Statistics and charts
  App.jsx                # Main app component
  index.js               # Entry point
```

## 🎨 Features in Detail

### Add New Expense
- Form validation ensures all fields are filled correctly
- Amount must be a positive number
- Date picker for easy date selection
- Category dropdown with 5 predefined categories

### Expense List
- Displays all expenses sorted by date (newest first)
- Color-coded category badges
- Delete button with confirmation
- Responsive card layout

### Filtering
- Filter by category (All, Food, Travel, Shopping, Bills, Other)
- Search expenses by title
- Filters work together (category + search)

### Statistics
- Total expenses amount
- Category-wise breakdown
- Interactive pie chart showing distribution

## 💾 Data Storage

All expenses are stored in browser localStorage with the key `"expenses"`. Data format:

```json
[
  {
    "id": "unique-id",
    "title": "Lunch",
    "amount": 12.50,
    "category": "Food",
    "date": "2025-12-06"
  }
]
```

## 🛠️ Technologies Used

- React 18
- Recharts (for pie chart visualization)
- CSS Modules (component-specific styling)
- LocalStorage API

## 📝 License

This project is open source and available for portfolio use.

