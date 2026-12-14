import React from 'react';
import AlertBox from './components/AlertBox';
import ListGroup from './components/ListGroup';

const departments = ['Administration', 'Nursing', 'Pharmacy', 'Laboratory'];

const App: React.FC = () => {
  return (
    <div className="container mt-4">
      <AlertBox type="info" onClose={() => console.log('Alert closed')}>
        <h5>Welcome to the Employee Management System</h5>
        <p className="mb-0">This message is passed to AlertBox as children.</p>
      </AlertBox>
      <ListGroup heading="Departments" items={departments} />
    </div>
  );
};

export default App;
