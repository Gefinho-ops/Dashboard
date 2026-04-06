import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function GraficBar({ data, dataKey = "valor", Xkey = "name" }) {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey={Xkey} />
          <YAxis />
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
              boxShadow: "0 4px 6px -1px rgb(0 0 0 /0.1)",
            }}
            labelStyle={{ fontWeight: "bold", color: "#334155" }}
          />
          <Bar dataKey={dataKey} fill="#35FF69" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
