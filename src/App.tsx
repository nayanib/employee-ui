import React from 'react';
import ListGroup from './components/ListGroup';

const departments = ['Administration', 'Nursing', 'Pharmacy', 'Laboratory'];

const App: React.FC = () => {
  const handleItemClick = (department: string) => {
    console.log(`Selected department: ${department}`);
  };

  return (
    <div className="container mt-4">
      <ListGroup heading="Departments" items={departments} onItemClick={handleItemClick} />
    </div>
  );
};

export default App;
