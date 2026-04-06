import H2 from "./H2";
import Link from "./Link";

export default function Support() {
  return (
    <div className="min-w-1/4 flex items-center flex-col">
      <H2 className={"text-2xl font-bold"}>Suporte</H2>
      <Link href={""} className={"hover:underline"}>
        FAQ
      </Link>
      <Link href={""} className={"hover:underline"}>
        Telefones
      </Link>
      <Link href={""} className={"hover:underline"}>
        Chat
      </Link>
    </div>
  );
}
