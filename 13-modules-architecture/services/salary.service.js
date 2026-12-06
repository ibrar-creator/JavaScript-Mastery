
export function calculateAnnualSalary(monthlySalary) {
  return monthlySalary * 12;
}

export function calculateBonus(monthlySalary, percentage) {
  return monthlySalary * percentage / 100;
}

export function calculateMonthlySalaryWithBonus(
  monthlySalary,
  percentage
) {
  return monthlySalary + calculateBonus(monthlySalary, percentage);
}
