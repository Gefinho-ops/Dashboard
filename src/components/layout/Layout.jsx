// Importação de componentes
import { Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import Nav from "./Nav";
import Footer from "./Footer";

export default function Layout() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("@App:token");
    navigate("login", { replace: true });
    console.log("clicou para sair!");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Nav onClick={handleLogout} />

      <main className="flex-1 py-2.5">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
