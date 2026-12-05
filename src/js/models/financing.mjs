export function calculateInstallment(principal, monthlyRatePercent, months) {
  const i = monthlyRatePercent / 100;
  if (i === 0) {
    return principal / months;
  }
  return (principal * i) / (1 - Math.pow(1 + i, -months));
}

export function buildBreakdown(price, downPayment, monthlyRate, months) {
  const financedAmount = price - downPayment;
  const installment = calculateInstallment(financedAmount, monthlyRate, months);
  const totalPaid = installment * months;
  return {
    price,
    downPayment,
    monthlyRate,
    months,
    financedAmount,
    installment,
    totalPaid,
    totalInterest: totalPaid - financedAmount,
    finalPrice: downPayment + totalPaid,
  };
}
