export function compareSaveVsFinance(breakdown, monthlySaving) {
  const saving = monthlySaving > 0 ? monthlySaving : breakdown.installment;
  const monthsToSave =
    saving > 0 ? Math.ceil(breakdown.financedAmount / saving) : 0;
  return {
    monthlySaving: saving,
    monthsToSave,
    monthsDifference: monthsToSave - breakdown.months,
    interestAvoided: breakdown.totalInterest,
    verdict: monthsToSave <= breakdown.months ? "save" : "finance",
  };
}
