// Importação de componentes e módulos.
import H1 from "../components/ui/H1";
import ButtonAdd from "../components/ui/ButtonAdd";
import ButtonCancel from "../components/ui/ButtonCancel";
import useSearch from "../hooks/useSearch";
import Table from "../components/ui/Table";
import { useEffect, useState } from "react";

export default function Releases() {
  // Importação de estados.
  const { debounceSearch } = useSearch();
  const [data, setData] = useState([]);

  // Declaração de funções e objetos/dados
  const filteredData = data.filter((item) =>
    item.ativo.toLowerCase().includes(debounceSearch.toLowerCase()),
  );

  const columns = [
    { key: "ativo", label: "Ativo" },
    { key: "tipo_ativo", label: "Tipo" },
    { key: "operacao", label: "Tipo de operação" },
    { key: "data_lancamento", label: "Data da opeação" },
    { key: "quantidade", label: "Quantidade" },
    { key: "preco_ativo", label: "Preço unitário" },
    { key: "total_operacao", label: "Total" },
  ];

  // Declaração de observadores
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/data/lancamentos.json");
        const data = await response.json();
        setData(data);
      } catch (erro) {
        console.error("Erro na fetch:", erro);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen">
      <section className="px-2.5">
        <H1 className={"text-5xl font-bold text-center my-5"}>
          Últimos lançamentos
        </H1>
        <Table columns={columns} data={filteredData} />
      </section>

      <section className="px-2.5 flex justify-end gap-2.5 mt-10">
        <ButtonAdd />
        <ButtonCancel />
      </section>
    </div>
  );
}
