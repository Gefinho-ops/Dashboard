// Importação de componentes e módulos.
import GraficPie from "../components/layout/GraficPie";
import Table from "../components/ui/Table";
import H1 from "../components/ui/H1";
import { useEffect, useState } from "react";
import H2 from "../components/ui/H2";
import P from "../components/ui/P";
import Card from "../components/layout/Card";
import useSearch from "../hooks/useSearch";

export default function Patrimony() {
  // Definição de estados.
  const [data, setData] = useState([]);
  const [arquive, setArquive] = useState(null);
  const [dataTable, setDataTable] = useState([]);
  const { debounceSearch } = useSearch();

  // Definição de observadores.
  useEffect(() => {
    const ativoFetch = async () => {
      try {
        const response = await fetch("/data/ativos.json");
        const data = await response.json();
        setData(data);
        console.log("data", data);
      } catch (erro) {
        console.error("Erro na fetch:", erro);
      }
    };
    ativoFetch();
  }, []);

  useEffect(() => {
    const tableFetch = async () => {
      try {
        const response = await fetch(`/data/${arquive.rotulo}.json`);
        const data = await response.json();
        setDataTable(data);
      } catch (erro) {
        console.error("Erro na fetch:", erro);
      }
    };
    tableFetch();
  }, [arquive]);

  //Declaração de funções e objetos/dados
  const filteredData = dataTable.filter((item) =>
    item.nome.toLowerCase().includes(debounceSearch.toLowerCase()),
  );

  const totalPatrimony = data.reduce((acc, curr) => {
    return acc + (curr.posicao || 0);
  }, 0);

  const variacaoTotal = data.reduce((acc, curr) => acc + curr.variacao, 0);
  const media = variacaoTotal / data.length;

  const variacaoRealTotal = data.reduce((acc, curr) => {
    return acc + (curr.variacaoReal || 0);
  }, 0);

  const proventosTotal = data.reduce((acc, curr) => {
    return acc + (curr.proventos || 0);
  }, 0);

  const columns = [
    { key: "nome", label: "Ativo" },
    {
      key: "patrimonio",
      label: "Patrimônio",
      render: (item) =>
        item.posicao.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        }),
    },
  ];

  const columnsTable2 = [
    { key: "nome", label: "Ativo" },
    {
      key: "posicao",
      label: "Posição",
      render: (item) =>
        item.posicao.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        }),
    },
    {
      key: "yoc",
      label: "YOC (yeld on cost)",
      render: (item) => `${item.yoc}%`,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Seção contendo os cards, table e grafic.  */}
      <section className="flex px-2.5">
        <div className="flex flex-1 flex-col justify-center items-center space-y-5">
          <div className="flex min-w-4xl gap-5">
            <Card className={"flex-1 text-center"}>
              <H2 className={"text-2xl font-bold"}>Patrimônio total</H2>
              <P className={"text-green-400"}>
                {totalPatrimony.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </P>
            </Card>
            <Card className={"flex flex-1 flex-col text-center"}>
              <H2 className={"text-2xl font-bold"}>Variação total</H2>
              <div className="flex gap-2.5 justify-center">
                <P className={"text-green-400"}>{`${media}%`}</P>
                <P className={"text-green-400"}>
                  {variacaoRealTotal.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </P>
              </div>
            </Card>
            <Card className={"flex-1 text-center"}>
              <H2 className={"text-2xl font-bold"}>Proventos recebidos</H2>
              <P className={"text-green-400"}>
                {proventosTotal.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </P>
            </Card>
          </div>
          <H1 className={"text-3xl font-bold"}>Tipos de ativo</H1>
          <Table
            columns={columns}
            data={data}
            onSelect={setArquive}
            className={"max-h-100"}
          />
        </div>

        {dataTable.length === 0 ? (
          <GraficPie data={data} />
        ) : (
          <GraficPie data={dataTable} />
        )}
      </section>
      {/* Seção contento a segunda table.  */}
      <section className="mt-10 px-2.5 space-y-2.5 flex flex-col items-center justify-center">
        <H2 className={"text-2xl font-bold"}>Lista de ativos</H2>
        {dataTable.length === 0 ? (
          <P>Selecione um tipo de ativo...</P>
        ) : (
          <Table
            data={filteredData}
            columns={columnsTable2}
            onSelect={(item) => console.log(item)}
          />
        )}
      </section>
    </div>
  );
}
