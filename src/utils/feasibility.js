export function calculateFeasibility(inputs, costIntel) {
  const { acquisitionPrice, targetExit, sqft } = inputs;
  const { hardCostPerSqft, softCostPct } = costIntel;

  const hardCostLow = hardCostPerSqft.low * sqft;
  const hardCostMid = hardCostPerSqft.mid * sqft;
  const hardCostHigh = hardCostPerSqft.high * sqft;

  const softCostLow = hardCostLow * softCostPct;
  const softCostMid = hardCostMid * softCostPct;
  const softCostHigh = hardCostHigh * softCostPct;

  const totalCostLow = acquisitionPrice + hardCostLow + softCostLow;
  const totalCostMid = acquisitionPrice + hardCostMid + softCostMid;
  const totalCostHigh = acquisitionPrice + hardCostHigh + softCostHigh;

  const grossProfitMid = targetExit - totalCostMid;
  const marginMid = (grossProfitMid / targetExit) * 100;
  const returnOnCost = (grossProfitMid / totalCostMid) * 100;

  let verdict;
  if (marginMid >= 20) verdict = "GO";
  else if (marginMid >= 10) verdict = "PROCEED WITH CAUTION";
  else verdict = "NO-GO";

  return {
    hardCost: { low: hardCostLow, mid: hardCostMid, high: hardCostHigh },
    softCost: { low: softCostLow, mid: softCostMid, high: softCostHigh },
    totalCost: { low: totalCostLow, mid: totalCostMid, high: totalCostHigh },
    grossProfit: grossProfitMid,
    margin: marginMid,
    returnOnCost,
    verdict,
    costPerSqft: hardCostPerSqft,
  };
}

export function formatCurrency(val) {
  if (Math.abs(val) >= 1_000_000) {
    return "$" + (val / 1_000_000).toFixed(2) + "M";
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);
}

export function formatPct(val) {
  return val.toFixed(1) + "%";
}
