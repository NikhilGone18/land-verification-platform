import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const LandCharts = ({ report }) => {
  const chartData = [
    { name: "Trust", score: report?.trustScore || 0 },
    { name: "Seller", score: report?.sellerTrustScore || 0 },
    { name: "Legal", score: report?.legalStatus === "clear" ? 92 : 28 }
  ];

  return (
    <div className="card-surface p-6">
      <h3 className="font-display text-xl font-bold">Risk Metrics</h3>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Bar dataKey="score" radius={[12, 12, 0, 0]} fill="#1f6f5d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LandCharts;
