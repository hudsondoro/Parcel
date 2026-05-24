import { useState } from "react";
import { PROJECT_TYPES } from "../data/costIntelligence";

export default function LandingPage({ onSubmit }) {
  const [address, setAddress] = useState("");
  const [projectType, setProjectType] = useState("");
  const [acquisitionPrice, setAcquisitionPrice] = useState("");
  const [targetExit, setTargetExit] = useState("");
  const [sqft, setSqft] = useState("");
  const [timeline, setTimeline] = useState("");
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!address.trim()) e.address = "Address required";
    if (!projectType) e.projectType = "Select a project type";
    if (!acquisitionPrice || isNaN(Number(acquisitionPrice.replace(/,/g, ""))))
      e.acquisitionPrice = "Enter a valid number";
    if (!targetExit || isNaN(Number(targetExit.replace(/,/g, ""))))
      e.targetExit = "Enter a valid number";
    if (!sqft || isNaN(Number(sqft.replace(/,/g, ""))))
      e.sqft = "Enter a valid number";
    if (!timeline || isNaN(Number(timeline)))
      e.timeline = "Enter a valid number";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSubmit({
      address: address.trim(),
      projectType,
      acquisitionPrice: Number(acquisitionPrice.replace(/,/g, "")),
      targetExit: Number(targetExit.replace(/,/g, "")),
      sqft: Number(sqft.replace(/,/g, "")),
      timeline: Number(timeline),
    });
  }

  function numInput(val, setter, key) {
    return (
      <input
        type="text"
        inputMode="numeric"
        value={val}
        onChange={(e) => {
          setter(e.target.value);
          setErrors((prev) => ({ ...prev, [key]: undefined }));
        }}
        className={`w-full bg-white border ${
          errors[key] ? "border-red-400" : "border-gray-300"
        } text-[#0F1117] font-mono text-sm px-4 py-3 focus:outline-none focus:border-[#0F1117] transition-colors`}
        style={{ fontFamily: "IBM Plex Mono, monospace" }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 px-8 py-5 flex items-center justify-between">
        <div>
          <span
            className="text-2xl font-bold tracking-tight text-[#0F1117]"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            PARCEL
          </span>
        </div>
        <span className="text-xs text-gray-400 tracking-widest uppercase">
          Nashville Development Intelligence
        </span>
      </header>

      {/* Hero */}
      <div className="max-w-3xl mx-auto w-full px-8 pt-16 pb-10">
        <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">
          Feasibility Engine · v1.0
        </p>
        <h1
          className="text-5xl font-bold leading-tight text-[#0F1117] mb-4"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Drop in a Nashville site.
          <br />
          Get a full feasibility read
          <br />
          in seconds.
        </h1>
        <p className="text-base text-gray-500 mt-4">
          Hardcoded Nashville construction intelligence + AI-written development thesis.
          Built for operators, not spreadsheets.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto w-full px-8 pb-20 flex flex-col gap-10"
      >
        {/* Address */}
        <div>
          <label className="block text-xs font-semibold tracking-widest uppercase text-gray-500 mb-2">
            Site Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              setErrors((prev) => ({ ...prev, address: undefined }));
            }}
            placeholder="123 Main St, Nashville, TN"
            className={`w-full border ${
              errors.address ? "border-red-400" : "border-gray-300"
            } text-[#0F1117] text-base px-4 py-3 focus:outline-none focus:border-[#0F1117] transition-colors`}
          />
          {errors.address && (
            <p className="text-red-500 text-xs mt-1">{errors.address}</p>
          )}
        </div>

        {/* Project type */}
        <div>
          <label className="block text-xs font-semibold tracking-widest uppercase text-gray-500 mb-3">
            Project Type
          </label>
          {errors.projectType && (
            <p className="text-red-500 text-xs mb-2">{errors.projectType}</p>
          )}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {PROJECT_TYPES.map((pt) => (
              <button
                key={pt.key}
                type="button"
                onClick={() => {
                  setProjectType(pt.key);
                  setErrors((prev) => ({ ...prev, projectType: undefined }));
                }}
                className={`border text-left px-3 py-3 text-xs font-medium transition-colors ${
                  projectType === pt.key
                    ? "bg-[#0F1117] border-[#0F1117] text-white"
                    : "bg-white border-gray-300 text-gray-700 hover:border-[#0F1117]"
                }`}
              >
                {pt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Assumptions */}
        <div>
          <label className="block text-xs font-semibold tracking-widest uppercase text-gray-500 mb-3">
            Assumptions
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Acquisition Price ($)
              </label>
              {numInput(acquisitionPrice, setAcquisitionPrice, "acquisitionPrice")}
              {errors.acquisitionPrice && (
                <p className="text-red-500 text-xs mt-1">{errors.acquisitionPrice}</p>
              )}
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Target Exit / Sale Price ($)
              </label>
              {numInput(targetExit, setTargetExit, "targetExit")}
              {errors.targetExit && (
                <p className="text-red-500 text-xs mt-1">{errors.targetExit}</p>
              )}
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Estimated Square Footage
              </label>
              {numInput(sqft, setSqft, "sqft")}
              {errors.sqft && (
                <p className="text-red-500 text-xs mt-1">{errors.sqft}</p>
              )}
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Project Timeline (months)
              </label>
              {numInput(timeline, setTimeline, "timeline")}
              {errors.timeline && (
                <p className="text-red-500 text-xs mt-1">{errors.timeline}</p>
              )}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="self-start bg-[#0F1117] text-white text-sm font-semibold tracking-widest uppercase px-10 py-4 hover:bg-[#F59E0B] hover:text-[#0F1117] transition-colors"
        >
          Run Feasibility →
        </button>
      </form>
    </div>
  );
}
