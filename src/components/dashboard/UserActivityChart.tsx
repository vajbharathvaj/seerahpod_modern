import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { name: "Mon", active: 320, premium: 120 },
  { name: "Tue", active: 420, premium: 180 },
  { name: "Wed", active: 380, premium: 150 },
  { name: "Thu", active: 520, premium: 220 },
  { name: "Fri", active: 480, premium: 200 },
  { name: "Sat", active: 620, premium: 280 },
  { name: "Sun", active: 580, premium: 250 },
];

export function UserActivityChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} barGap={8}>
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
          labelStyle={{ color: "hsl(var(--foreground))" }}
          cursor={{ fill: "hsl(var(--secondary))", opacity: 0.3 }}
        />
        <Bar
          dataKey="active"
          fill="hsl(var(--primary))"
          radius={[6, 6, 0, 0]}
          name="Active Users"
        />
        <Bar
          dataKey="premium"
          fill="hsl(var(--accent))"
          radius={[6, 6, 0, 0]}
          name="Premium Users"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
