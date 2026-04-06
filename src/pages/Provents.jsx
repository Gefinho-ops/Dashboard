// Importação de componentes e módulos.
import GraficLine from "../components/layout/GraficLine";
import Table from "../components/ui/Table";
import H1 from "../components/ui/H1";
import { useEffect, useState } from "react";
import P from "../components/ui/P";

export default function Provents() {
  // Declaração de estados.
  const [data, setData] = useState([]);
  const [dataTable, setDataTable] = useState([]);

  // Declaração de observadores.
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/data/proventos.json");
        const data = await response.json();
        setData(data);
      } catch (erro) {
        console.error("Erro na fetch:", erro);
      }
    };
    fetchData();
  }, []);

  // Declaração de funções e objetos/dados
  const columns = [
    { key: "pagador", label: "Ativo" },
    { key: "ticker", label: "Ticker" },
    {
      key: "data",
      label: "Data",
      render: (item) => new Date(item.data).toLocaleDateString("pt-BR"),
    },
    {
      key: "valor",
      label: "Dividendos",
      render: (item) => {
        return item.valor.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        });
      },
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="px-2.5">
        <H1 className={"text-5xl font-bold text-center my-5"}>
          Proventos recebidos
        </H1>
        <GraficLine data={data} onSelect={setDataTable} />
      </section>

      <section className="mt-10 px-2.5">
        <H1 className={"text-5xl font-bold text-center my-5"}>
          Ativos que pagaram
        </H1>
        {!dataTable.proventos || dataTable.proventos.length === 0 ? (
          <P className={"text-center"}>
            Selecione um mês no gráfico para ver os detalhes
          </P>
        ) : (
          <Table columns={columns} data={dataTable.proventos} />
        )}
      </section>
    </div>
  );
}
