import { useState } from 'react';
import type { ChangeEvent } from 'react';
import Switch from '@mui/material/Switch';
import './index.css';

import EmployeeDashBoard from './components/EmployeeDashboard';
import ManagerDashBoard from './components/ManagerDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import { EventsProvider } from './components/EventsContext';
import ManagerDashboard from './components/ManagerDashboard';

const App = () => {
  const [isManager, setIsManager] = useState(true);

  const handleSwitch = (event: ChangeEvent<HTMLInputElement>) => {
    setIsManager(event.target.checked);
  };

   return (
    <EventsProvider>
      <div>
        <div>
          Employee
          <Switch checked={isManager} onChange={handleSwitch} />
          Manager
        </div>

        {isManager ? (
          <ManagerDashboard />
        ) : (
          <EmployeeDashboard />
        )}
      </div>
    </EventsProvider>
  );
};

export default App;