import InputSearch from "../ui/InputSearch";
import ButtonLogout from "../ui/ButtonLogout";
import Menu from "../ui/Menu";

export default function Nav({ onClick }) {
  return (
    <nav className="flex justify-between px-8">
      <InputSearch />
      <div className="flex">
        <Menu />
        <ButtonLogout onClick={onClick} />
      </div>
    </nav>
  );
}
