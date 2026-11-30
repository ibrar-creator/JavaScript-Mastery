const employees = [
  {
    id: 1,
    name: "Ali",
    department: "Development",
    salary: 80000,
    active: true
  },
  {
    id: 2,
    name: "Ahmed",
    department: "Marketing",
    salary: 60000,
    active: true
  },
  {
    id: 3,
    name: "Sara",
    department: "HR",
    salary: 70000,
    active: false
  },
  {
    id: 4,
    name: "Ibrar",
    department: "Development",
    salary: 100000,
    active: true
  },
  {
    id:5,
    name: "kanju",
    department: "HDR",
    salary: 120000,
    active: true
  }
];

// 1. Display all employees
console.log("=== ALL EMPLOYEES ===");

for (const employee of employees) {
  console.log(employee.name);
}

// 2. Find active employees
console.log("\n=== ACTIVE EMPLOYEES ===");

for (const employee of employees) {
  if (employee.active) {
    console.log(employee.name);
  }
}
// display employees with salary greater than 70000
console.log("\n=== EMPLOYEES WITH SALARY GREATER THAN 70000 ===");
for (const employee of employees) {
  if (employee.salary > 70000) {
    console.log(employee.name);
  }
}
// average salary of employees
let totalSalaryForAverage = 0;
for (const employee of employees) {
  totalSalaryForAverage += employee.salary;
}
const averageSalary = totalSalaryForAverage / employees.length;
console.log("\nAverage Salary:", averageSalary);
// inactive employees
console.log("\n=== INACTIVE EMPLOYEES ===");
for (const employee of employees) {
  if (!employee.active) {
    console.log(employee.name);
  }
}

// 3. Calculate total salary
let totalSalary = 0;

for (const employee of employees) {
  totalSalary += employee.salary;
}

console.log("\nTotal Salary:", totalSalary);

// 4. Find developers
console.log("\n=== DEVELOPERS ===");

for (const employee of employees) {
  if (employee.department === "Development") {
    console.log(employee.name);
  }
}

// 5. Count employees
let employeeCount = 0;

for (const employee of employees) {
  employeeCount++;
}

console.log("\nTotal Employees:", employeeCount);
// print employees 1 to 5 using for loop
console.log("\n=== EMPLOYEES 1 TO 5 ===");
for (let i = 0; i < 5; i++) {
  console.log(employees[i].name);
}