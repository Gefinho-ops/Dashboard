// Importações de módulos e componentes.
import Table from "../components/ui/Table";
import P from "../components/ui/P";
import H1 from "../components/ui/H1";
import AssetCard from "../components/layout/AssetCard";
import Dropdown from "../components/ui/Dropdown";
import GraficBar from "../components/layout/GraficBar";
import ButtonTheme from "../components/ui/ButtonTheme";
import { useEffect, useState } from "react";
import useSearch from "../hooks/useSearch";

export default function Home() {
  // Declaração de Estados
  const { debounceSearch } = useSearch();
  const [itemDropdown, setItemDropdown] = useState("Ações");
  const [dataTable, setDataTable] = useState([]);
  const [cardDetails, setCardDetails] = useState([]);

  // Declaração de Observadores
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (itemDropdown === "Ações") {
          const response = await fetch("/data/Acoes.json");
          const data = await response.json();
          setDataTable(data);
        } else if (itemDropdown === "FII") {
          const response = await fetch("/data/FII.json");
          const data = await response.json();
          setDataTable(data);
        } else if (itemDropdown === "Stocks") {
          const response = await fetch("/data/Stocks.json");
          const data = await response.json();
          setDataTable(data);
        } else {
          setDataTable([]);
        }
      } catch (erro) {
        console.error("erro ao buscar dados;", erro);
      }
    };
    fetchData();
  }, [itemDropdown]);

  //Declaração de funções e objetos/dados
  const filteredData = dataTable.filter((item) =>
    item.nome.toLowerCase().includes(debounceSearch.toLowerCase()),
  );

  const columns = [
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
      key: "variacao",
      label: "Variação",
      render: (item) => `${item.variacao}%`,
    },
    {
      key: "yoc",
      label: "YOC (yeld on cost)",
      render: (item) => `${item.yoc}%`,
    },
  ];

  const dataGrafic = [
    { name: "Jan", valor: 400 },
    { name: "Fev", valor: 300 },
    { name: "Mar", valor: 600 },
  ];

  return (
    <div className="min-h-screen">
      <section className="px-2.5">
        <H1 className={"text-5xl font-bold text-center my-5"}>
          Proventos recebidos
        </H1>
        <GraficBar data={dataGrafic} />

        <div className="flex justify-between px-10">
          <div className="w-30 bg-amber-400 opacity-0"></div>
          <Dropdown
            options={["Ações", "FII", "Stocks"]}
            onSelect={setItemDropdown}
          />
        </div>
      </section>

      <section className="px-2.5">
        <H1 className={"text-5xl font-bold text-center my-5"}>
          Tabela de ativos
        </H1>
        <div className="flex gap-2 px-5 my-3">
          {filteredData.length === 0 ? (
            <P className="text-center mt-4 min-w-3/4">Nenhum item encontrado</P>
          ) : (
            <Table
              data={filteredData}
              columns={columns}
              onSelect={setCardDetails}
              className={"flex-1"}
            />
          )}
          {cardDetails.length != 0 && <AssetCard {...cardDetails} />}
        </div>
      </section>
    </div>
  );
}
