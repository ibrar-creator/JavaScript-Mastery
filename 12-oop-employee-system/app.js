
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.isActive = true;
  }

  login() {
    console.log(`${this.name} logged in`);
  }

  getProfile() {
    return {
      name: this.name,
      email: this.email,
      active: this.isActive
    };
  }
}

class Employee extends User {
  #salary;

  constructor(name, email, role, salary) {
    super(name, email);

    this.role = role;
    this.#salary = salary;
  }

  getSalary() {
    return this.#salary;
  }

  updateSalary(amount) {
    if (amount <= 0) {
      console.log("Invalid salary amount");
      return;
    }

    this.#salary = amount;
    console.log("Salary updated successfully");
  }

  getEmployeeDetails() {
    return {
      ...this.getProfile(),
      role: this.role,
      salary: this.#salary
    };
  }
}

class Admin extends Employee {
  constructor(name, email, salary) {
    super(name, email, "Admin", salary);

    this.permissions = ["read", "write", "delete"];
  }

  manageUsers() {
    console.log(`${this.name} is managing users`);
  }
}

// Create employees
const employee1 = new Employee(
  "Ibrar",
  "ibrar@example.com",
  "Full Stack Developer",
  100000
);

const admin1 = new Admin(
  "Ali",
  "ali@example.com",
  150000
);

// Login
employee1.login();
admin1.login();

// Employee details
console.log(employee1.getEmployeeDetails());

// Update salary
employee1.updateSalary(120000);

console.log("Updated Salary:", employee1.getSalary());

// Admin permissions
admin1.manageUsers();

console.log("Admin Permissions:", admin1.permissions);

// Prototype check
console.log(
  employee1 instanceof Employee
);

console.log(
  employee1 instanceof User
);
