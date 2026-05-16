import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "5k", sales: 20, profit: 30 },
  { name: "10k", sales: 40, profit: 70 },
  { name: "20k", sales: 30, profit: 40 },
  { name: "30k", sales: 80, profit: 20 },
  { name: "40k", sales: 50, profit: 60 },
  { name: "50k", sales: 70, profit: 30 },
  { name: "60k", sales: 40, profit: 90 },
];

const RevenueChart = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />

        <Area type="monotone" dataKey="sales" fill="#ff7a59" />
        <Area type="monotone" dataKey="profit" fill="#a084f7" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default RevenueChart;