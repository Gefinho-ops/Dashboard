import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function GraficPie({ data, className }) {
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className={`h-120 min-w-1/4 ${className}`}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx={"50%"}
            cy={"50%"}
            innerRadius={60}
            outerRadius={150}
            fill="#8884d8"
            activeShape={{ outerRadius: 170 }}
            isAnimationActive={true}
            animationDuration={400}
            animationEasing="ease-out"
            paddingAngle={3}
            dataKey={"posicao"}
            nameKey={"nome"}
            label={({ nome, percent }) =>
              `${nome}: ${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [
              Number(value).toLocaleString(
                "pt-BR",
                { style: "currency", currency: "BRL" },
                name.toUpperCase(),
              ),
            ]}
            contentStyle={{ borderRadius: "10px" }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
