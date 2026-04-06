import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function GraficLine({ data, onSelect }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
        <XAxis dataKey="mes" axisLine={false} tickLine={false} />
        <YAxis axisLine={false} tickLine={false} />
        <Tooltip
          formatter={(value, name) => [
            Number(value).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            }),
            name.toUpperCase(),
          ]}
          contentStyle={{
            borderRadius: "10px",
            border: "none",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          }}
        />
        <Line
          type="monotone" // Curva suave
          dataKey="total_mes"
          stroke="#8884d8"
          strokeWidth={3}
          dot={{ r: 6, fill: "#8884d8" }} // Pontos na linha
          activeDot={{
            r: 8,
            onClick: (event, payload) => {
              const dados = payload.payload;
              onSelect(dados);
              console.log(dados);
            },
          }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
