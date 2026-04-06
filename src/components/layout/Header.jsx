// Importação de componentes
import H1 from "../ui/H1";
import ImagePerfil from "../ui/ImagePerfil";
import ButtonTheme from "../ui/ButtonTheme";
// Importação de imagens
import perfil from "../../assets/images/perfil.jpeg";

export default function Header() {
  return (
    <header className="p-4 flex justify-between items-center">
      <div className=" flex gap-2.5">
        <ImagePerfil src={perfil} alt={"Minha imagem de perfil"} />
        <ButtonTheme />
      </div>

      <H1 className={"text-5xl font-bold "}>Meu Dashboard</H1>
    </header>
  );
}
