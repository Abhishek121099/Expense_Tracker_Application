import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import './ExpenseSummary.css';

const ExpenseSummary = ({ expenses }) => {
  const summary = useMemo(() => {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    const categoryTotals = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});

    const categoryData = Object.entries(categoryTotals).map(([name, value]) => ({
      name,
      value: parseFloat(value.toFixed(2))
    }));

    return { total, categoryTotals, categoryData };
  }, [expenses]);

  const COLORS = {
    Food: '#10b981',
    Travel: '#3b82f6',
    Shopping: '#8b5cf6',
    Bills: '#f59e0b',
    Other: '#6b7280'
  };

  const chartData = summary.categoryData.map(item => ({
    ...item,
    fill: COLORS[item.name] || '#6b7280'
  }));

  return (
    <div className="expense-summary">
      <h2>Statistics Summary</h2>
      
      <div className="summary-content">
        <div className="total-expenses">
          <h3>Total Expenses</h3>
          <p className="total-amount">${summary.total.toFixed(2)}</p>
        </div>

        <div className="category-breakdown">
          <h3>By Category</h3>
          <div className="category-list">
            {Object.entries(summary.categoryTotals).map(([category, amount]) => (
              <div key={category} className="category-item">
                <span 
                  className="category-dot" 
                  style={{ backgroundColor: COLORS[category] || '#6b7280' }}
                ></span>
                <span className="category-name">{category}:</span>
                <span className="category-amount">${amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {chartData.length > 0 && (
          <div className="chart-container">
            <h3>Category Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseSummary;

