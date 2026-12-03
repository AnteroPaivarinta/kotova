import { useState } from 'react';
import type { ChangeEvent } from 'react';
import Switch from '@mui/material/Switch';
import './index.css';

import EmployeeDashBoard from './components/EmployeeDashboard';
import ManagerDashBoard from './components/ManagerDashboard';

const App = () => {
  const [isManager, setIsManager] = useState(true);

  const handleSwitch = (event: ChangeEvent<HTMLInputElement>) => {
    setIsManager(event.target.checked);
  };

  

  return (
    <div>
      <div>
        Employee
        <Switch
          checked={isManager}
          onChange={handleSwitch}
        />
        Manager
      </div>

      {isManager ? (
        <ManagerDashBoard />
      ) : (
        <EmployeeDashBoard />
      )}
    </div>
  );
};

export default App;