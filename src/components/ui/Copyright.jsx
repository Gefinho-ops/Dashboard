import { CopyrightIcon } from "lucide-react";
import P from "./P";

export default function Copyright() {
  return (
    <div className="w-full flex items-center justify-center bg-black">
      <CopyrightIcon className="text-white" />
      <P className="text-md p-2 text-white">2026 Copyright - Gefinho DEV</P>
    </div>
  );
}
