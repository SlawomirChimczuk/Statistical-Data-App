"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type RecordItem = {
  id: string;
  label: string;
  value: number;
  recordedAt: Date;
};

export default function RecordGraph({ records }: { records: RecordItem[] }) {
  const chartData = records.map((record) => ({
    name: record.label,
    date: new Date(record.recordedAt).toLocaleDateString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }),
    value: record.value,
  }));

  return (
    <div className="mt-6 bg-white p-6 rounded-lg border border-mauve-200">
      <h3 className="text-sm font-medium text-mauve-400 mb-4">
        Values Over Time
      </h3>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: "#78716c" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#78716c" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                borderColor: "#e7e5e4",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#57534e"
              fill="#d6d3d1"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}