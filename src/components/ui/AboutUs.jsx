import H2 from "./H2";
import Link from "./Link";

export default function AboutUs() {
  return (
    <div className="min-w-1/4 flex flex-col items-center">
      <H2 className={"text-2xl font-bold"}>Sobre-nós</H2>
      <Link href={""} className={"hover:underline"}>
        Informações da empresa
      </Link>
      <Link href={""} className={"hover:underline"}>
        Contato
      </Link>
      <Link href={""} className={"hover:underline"}>
        Blog
      </Link>
    </div>
  );
}
