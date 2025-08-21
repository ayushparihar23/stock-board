import React from 'react';
import StockTable from './StockTable';

function App() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold text-center">Stock Price Dashboard</h1>
      <StockTable />
    </div>
  );
}

export default App;