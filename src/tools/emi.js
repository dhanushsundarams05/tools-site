export function calculateEMI(principal, annualRate, months) {
  const r = (annualRate / 100) / 12;
  if (!months || months <= 0) return 0;
  if (r === 0) return principal / months;
  const emi = (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  return emi;
}