import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import ButtonAdd from "./ButtonAdd";

export default function Contact() {
  return (
    <div className=" min-w-1/4 flex flex-col items-center space-y-2 my-auto">
      <div className="flex gap-2">
        <FaTwitter className="text-4xl" />
        <FaFacebook className="text-4xl" />
        <FaInstagram className="text-4xl" />
      </div>
      <div>
        <ButtonAdd>Contato</ButtonAdd>
      </div>
    </div>
  );
}
