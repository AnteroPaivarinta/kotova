import Calendar from './Calendar';

const EmployeeDashboard = () => {
  return (
    <div>
      <h2>Employee Dashboard (logged as Työntekijä 1)</h2>
      <Calendar employeeId="1" />
    </div>
  );
};

export default EmployeeDashboard;