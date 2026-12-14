import React from 'react';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import { initialEmployees } from './data/employees';

const App: React.FC = () => {
  return (
    <div className="container mt-4">
      <ListEmployeeComponent
        employees={initialEmployees}
        onDelete={(id) => console.log('Delete', id)}
      />
    </div>
  );
};

export default App;
