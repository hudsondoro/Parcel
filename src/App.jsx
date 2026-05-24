import { useState } from "react";
import LandingPage from "./components/LandingPage";
import ReportPage from "./components/ReportPage";
import { NASHVILLE_COST_INTELLIGENCE } from "./data/costIntelligence";
import { calculateFeasibility } from "./utils/feasibility";

export default function App() {
  const [report, setReport] = useState(null);

  function handleSubmit(inputs) {
    const costIntel = NASHVILLE_COST_INTELLIGENCE[inputs.projectType];
    const result = calculateFeasibility(inputs, costIntel);
    setReport({ inputs, costIntel, result });
    window.scrollTo(0, 0);
  }

  if (report) {
    return (
      <ReportPage
        inputs={report.inputs}
        costIntel={report.costIntel}
        result={report.result}
        onBack={() => setReport(null)}
      />
    );
  }

  return <LandingPage onSubmit={handleSubmit} />;
}
