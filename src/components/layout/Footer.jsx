import AboutUs from "../ui/AboutUs";
import Contact from "../ui/Contact";
import Copyright from "../ui/Copyright";
import Logo from "../ui/Logo";
import Support from "../ui/Support";

export default function Footer() {
  return (
    <footer className="flex flex-col border">
      <div className="px-10 grid grid-cols-4 gap-4">
        <Logo className="flex-1" />
        <AboutUs className="flex-1" />
        <Support className="flex-1" />
        <Contact className="flex-1" />
      </div>

      <Copyright />
    </footer>
  );
}
