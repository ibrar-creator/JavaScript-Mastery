
import {
  getAllEmployees,
  getEmployeeById,
  addEmployee
} from "./services/employee.service.js";

import {
  calculateAnnualSalary,
  calculateBonus
} from "./services/salary.service.js";

import {
  formatCurrency,
  formatEmployee
} from "./utils/formatter.js";

// Display all employees
console.log("========== EMPLOYEE LIST ==========");

getAllEmployees().forEach(employee => {
  console.log(formatEmployee(employee));
});

// Find employee
console.log("========== SEARCH EMPLOYEE ==========");

const employee = getEmployeeById(1);

if (employee) {
  console.log(formatEmployee(employee));

  console.log(
    "Annual Salary:",
    formatCurrency(calculateAnnualSalary(employee.salary))
  );

  console.log(
    "Bonus:",
    formatCurrency(calculateBonus(employee.salary, 10))
  );
}

// Add employee
console.log("========== ADD EMPLOYEE ==========");

const newEmployee = {
  id: 4,
  name: "Ahmed",
  role: "DevOps Engineer",
  salary: 120000
};

addEmployee(newEmployee);

console.log(formatEmployee(newEmployee));

console.log(
  "Total Employees:",
  getAllEmployees().length
);
