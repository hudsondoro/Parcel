export async function generateThesis(inputs, costIntel, result) {
  const { address, projectType, acquisitionPrice, targetExit, sqft, timeline } = inputs;
  const perSqft = costIntel.hardCostPerSqft.mid;

  const userPrompt = `Write a development feasibility thesis for the following Nashville project:

Address: ${address}
Project type: ${costIntel.label}
Acquisition price: $${acquisitionPrice.toLocaleString()}
Estimated hard cost (mid): $${result.hardCost.mid.toLocaleString()} ($${perSqft}/sqft)
Total all-in cost: $${result.totalCost.mid.toLocaleString()}
Target exit value: $${targetExit.toLocaleString()}
Projected margin: ${result.margin.toFixed(1)}%
Timeline: ${timeline} months
Verdict: ${result.verdict}

Cover: (1) whether the numbers make sense given current Nashville market conditions, (2) the key risk or opportunity specific to this project type and likely submarket, (3) what would need to be true for this to be a strong deal. Be direct. 2–3 paragraphs max.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 600,
      system:
        "You are a senior development analyst at a Nashville-based real estate investment firm with deep knowledge of Nashville's submarkets, construction costs, and market conditions as of 2025. You write clear, direct, professional feasibility notes. No fluff. No disclaimers. Write like you're advising a capital partner.",
      messages: [{ role: "user", content: userPrompt }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || "API request failed");
  }

  const data = await response.json();
  return data.content[0].text;
}
