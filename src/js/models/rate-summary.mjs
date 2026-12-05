export function summarizeRates(rates) {
  return rates.reduce(
    (summary, rate) => ({
      count: summary.count + 1,
      min: Math.min(summary.min, rate.monthlyRate),
      max: Math.max(summary.max, rate.monthlyRate),
    }),
    { count: 0, min: Infinity, max: -Infinity },
  );
}

export function pickTypicalRate(rates) {
  const sorted = rates.slice().sort((a, b) => a.monthlyRate - b.monthlyRate);
  return sorted[Math.floor(sorted.length / 2)];
}
