"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import type { AnalyticStatsProps } from "./AnalyticsStats";

const COLORS = ["#292524", "#57534e", "#78716c", "#a8a29e", "#d6d3d1"];

export default function AnalyticsPieChart({ datasets }: AnalyticStatsProps) {
  const chartData = datasets
    .filter((dataset) => dataset._count.records > 0)
    .map((dataset) => ({
      name: dataset.name,
      value: dataset._count.records,
    }));

  return (
    <div className="block p-6 bg-white rounded-xl border border-mauve-200 shadow-xs transition duration-300 grow">
      <h2 className="text-sm text-center text-stone-800 font-semibold pb-3 lg:text-left">
        Records Distribution
      </h2>

      {chartData.length > 0 ? (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderColor: "#e7e5e4",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p className="mt-8 text-center text-sm text-mauve-400">
          No sub-records available to display chart.
        </p>
      )}
    </div>
  );
}