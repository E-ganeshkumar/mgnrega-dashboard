import React from "react";

export default function DistrictSelector({
  states,
  districts,
  selectedState,
  selectedDistrict,
  onStateChange,
  onDistrictChange,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 justify-center items-center my-6">
      <select
        value={selectedState}
        onChange={(e) => onStateChange(e.target.value)}
        className="border border-gray-300 p-2 rounded w-60"
      >
        <option value="">Select State</option>
        {states.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <select
        value={selectedDistrict}
        onChange={(e) => onDistrictChange(e.target.value)}
        className="border border-gray-300 p-2 rounded w-60"
      >
        <option value="">Select District</option>
        {districts.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </select>
    </div>
  );
}
