
export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatEmployee(employee) {
  return `
ID: ${employee.id}
Name: ${employee.name}
Role: ${employee.role}
Salary: ${formatCurrency(employee.salary)}
`;
}
