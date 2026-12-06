
const employees = [
  {
    id: 1,
    name: "Ibrar",
    role: "Full Stack Developer",
    salary: 100000
  },
  {
    id: 2,
    name: "Ali",
    role: "Backend Developer",
    salary: 80000
  },
  {
    id: 3,
    name: "Sara",
    role: "Frontend Developer",
    salary: 90000
  }
];

export function getAllEmployees() {
  return employees;
}

export function getEmployeeById(id) {
  return employees.find(employee => employee.id === id);
}

export function addEmployee(employee) {
  employees.push(employee);

  return employee;
}
