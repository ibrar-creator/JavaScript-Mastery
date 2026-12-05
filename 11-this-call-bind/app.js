
const employee = {
  name: "Ibrar Hussain",
  role: "Full Stack Developer",
  salary: 100000,

  getDetails() {
    return `
Employee: ${this.name}
Role: ${this.role}
Salary: Rs. ${this.salary}
    `;
  }
};

// Normal method call
console.log(employee.getDetails());

// Reusable function
function updateSalary(increment, bonus) {
  this.salary += increment + bonus;

  console.log(
    `${this.name}'s new salary: Rs. ${this.salary}`
  );
}

// call()
updateSalary.call(employee, 10000, 5000);

// apply()
updateSalary.apply(employee, [5000, 2000]);

// bind()
const showEmployee = employee.getDetails.bind(employee);

console.log(showEmployee());

// Another employee
const employee2 = {
  name: "Ali",
  role: "Backend Developer",
  salary: 80000
};

// Reuse same method for another object
console.log(employee.getDetails.call(employee2));
