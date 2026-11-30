const employee = "Ibrar";

let basicSalary = 80000;
let bonus = 15000;
let taxPercentage = 12;

// Calculate total salary
const grossSalary = basicSalary + bonus;

// Calculate tax
const tax = grossSalary * taxPercentage / 100;

// Calculate final salary
const netSalary = grossSalary - tax;

// Display report
console.log("===== SALARY REPORT =====");

console.log("Employee:", employee);
console.log("Basic Salary:", basicSalary);
console.log("Bonus:", bonus);
console.log("Gross Salary:", grossSalary);
console.log("Tax:", tax);
console.log("Net Salary:", netSalary);