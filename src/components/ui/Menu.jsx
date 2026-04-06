import LinkMenu from "./LinkMenu";

export default function Menu() {
  const menu = [
    { id: 1, path: "/", name: "Home" },
    { id: 2, path: "/patrimony", name: "Patrimônio" },
    { id: 3, path: "/provents", name: "Proventos" },
    { id: 4, path: "/releases", name: "Lançamentos" },
  ];
  return (
    <div className="flex gap-5">
      <ul className="flex gap-5">
        {menu.map((item) => (
          <li key={item.id}>
            <LinkMenu to={item.path}>{item.name}</LinkMenu>
          </li>
        ))}
      </ul>
    </div>
  );
}
