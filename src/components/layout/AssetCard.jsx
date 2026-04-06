import imageDefault from "../../assets/images/default.png";

export default function AssetCard({
  className,
  alt,
  imagem,
  nome,
  posicao,
  proventos,
  variacao,
  variacaoReal,
  total,
  justPrice,
  myPrice,
}) {
  return (
    <div
      className={`rounded-xl shadow p-4 min-w-1/4 flex flex-col justify-center space-y-2 items-center" ${className}`}
    >
      {/* Ativo  */}
      <div className="flex items-center gap-2.5">
        <img
          src={imagem || imageDefault}
          alt={alt || "Foto em branco"}
          className="w-15 h-15 rounded-full border-2 border-green-400"
        />
        <h1 className="text-3xl font-bold">{nome || "---"}</h1>
      </div>
      {/* Posição no Ativo  */}
      <div className="flex items-center gap-2.5">
        <h2 className="font-bold">Posição: </h2>
        <p className="text-green-400">
          {typeof posicao === "number"
            ? posicao.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })
            : "---"}
        </p>
      </div>
      {/* Proventos Recebidos  */}
      <div className="flex items-center gap-2.5">
        <h2 className="font-bold">Dividendos Recebidos: </h2>
        <p className="text-green-400">
          {typeof proventos === "number"
            ? proventos.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })
            : "---"}
        </p>
      </div>
      {/* Variação  */}
      <div className="flex items-center gap-2.5">
        <h2 className="font-bold">Variação: </h2>
        <p className="text-green-400">
          {typeof variacao === "number" ? `${variacao}%` : "---"}
        </p>
        <p className="text-green-400">
          ({" "}
          {typeof variacaoReal === "number"
            ? variacaoReal.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })
            : "---"}
          )
        </p>
      </div>
      {/* Lucro total  */}
      <div className="flex items-center gap-2.5">
        <h2 className="font-bold">Lucro total: </h2>
        <p className="text-green-400">
          {" "}
          {typeof total === "number"
            ? total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })
            : "---"}
        </p>
      </div>
      {/* Preço Justo e Preço médio  */}
      <div className="flex items-center gap-2.5">
        <div className="flex gap-0.5">
          <h2 className="font-bold">Preço Justo: </h2>
          <p className="text-green-400">
            {" "}
            {typeof justPrice === "number"
              ? justPrice.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })
              : "---"}
          </p>
        </div>
        <div className="flex gap-0.5">
          <h2 className="font-bold">Preço Médio:</h2>
          <p className="text-green-400">
            {" "}
            {typeof myPrice === "number"
              ? myPrice.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })
              : "---"}
          </p>
        </div>
      </div>
    </div>
  );
}
