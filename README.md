


# Shift Scheduling Application

A shift scheduling application built with React and TypeScript for managing and tracking employee work shifts in a cleaning company.

## Technologies

- **React** – Building the user interface using reusable components.
- **TypeScript** – Static typing and improved code maintainability.
- **Vite** – Development environment and build tool.
- **FullCalendar** – Calendar interface and shift management.
- **Material UI (MUI)** – UI components, including the role selection switch.
- **CSS** – Application styling.
- **React Context API** – Sharing application state between components.

## Features

### Manager
- View all employees' shifts in the calendar.
- Add and manage employee shifts.
- Delete existing shifts.
- Drag and drop shifts to reschedule them.
- View employees' weekly working hours.
- Manage employee schedules from a single calendar view.
- Automatic Shift Reassignment – When a shift is deleted by either a manager or an employee, the application searches for another employee who has fewer than 37.5 scheduled working hours for the week and can take over the shift.

### Employee
- View personal work shifts.
- Browse assigned shifts in the calendar.
- View personal work schedules without seeing other employees' shifts.

### User Interface
- Switch between Manager and Employee views.
- Interactive calendar displaying scheduled shifts.
- Multiple calendar views.
- Automatic calculation of weekly working hours.

## Possible Future Improvements

If more time had been available, several additional features and improvements could have been implemented:

- **PostgreSQL Database** – Store employee information, shifts, and other application data in a persistent relational database instead of managing data only in the application.
- **User Authentication** – Implement personal employee accounts with secure login functionality. Employees would only be able to access their own schedules, while managers would have additional permissions to manage shifts and employees.
- **Azure Deployment** – Deploy the application to Microsoft Azure to make it accessible online.
- **Docker** – Containerize the application to simplify development, deployment, and environment configuration.
- **Unit Testing** – Add automated unit tests to verify individual functions and components, especially working-hour calculations and shift management.
- **Backend API** – Implement a backend service to handle database operations, authentication, and business logic.
- **Improved Error Handling** – Add more comprehensive error handling and input validation to improve application reliability.

These improvements would make the application more suitable for production use, improve maintainability, and provide a more complete shift management solution.

## Demo

A demonstration video of the application is available below.

https://github.com/user-attachments/assets/1503e6d4-763c-4a96-bfb0-8f9f93888f1b
## Getting Started

### Installation

Install project dependencies:

```bash
npm install
```
###  Run the project

```bash
npm run dev
```
