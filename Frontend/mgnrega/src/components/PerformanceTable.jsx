import React from "react";

export default function PerformanceTable({ data }) {
  if (!data || data.length === 0)
    return (
      <p className="text-center text-gray-500 mt-4">
        Select a district to see performance data.
      </p>
    );

  return (
    <div className="overflow-x-auto mt-6 mx-auto w-full max-w-4xl">
      <table className="min-w-full border-collapse border border-gray-300">
        <thead className="bg-green-100">
          <tr>
            <th className="border p-2">Month</th>
            <th className="border p-2">Households Worked</th>
            <th className="border p-2">Persondays Generated</th>
            <th className="border p-2">Funds Spent (₹ Cr)</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p, i) => (
            <tr key={i} className="text-center">
              <td className="border p-2">{p.month}</td>
              <td className="border p-2">{p.households_worked}</td>
              <td className="border p-2">{p.persondays_generated}</td>
              <td className="border p-2">{p.total_funds_spent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
