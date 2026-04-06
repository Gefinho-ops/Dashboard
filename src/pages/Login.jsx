import { useState } from "react";
import H1 from "../components/ui/H1";
import InputEmail from "../components/ui/InputEmail";
import InputPassword from "../components/ui/InputPassword";
import ButtonCancel from "../components/ui/ButtonCancel";
import ButtonLogin from "../components/ui/ButtonLogin";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/data/login.json");
      const data = await response.json();

      const userFound = data.users.find(
        (u) => u.email === email && u.password === password,
      );

      if (userFound) {
        localStorage.setItem("@App:token", "meu-token-gerado-pela-api");
        navigate("/");
      } else {
        setError("E-mail e/ou senha inválidos!");
      }
    } catch (erro) {
      console.error("Erro na fetch:", erro);
      setError("Falha ao concetar com servidor!");
    }
  }

  return (
    <div className="min-h-screen">
      <H1 className={"text-5xl font-bold text-center mt-50 mb-5"}>
        Faça Login
      </H1>
      <form
        onSubmit={handleLogin}
        className="w-md p-5 border rounded-md flex flex-col space-y-3 m-auto"
      >
        <InputEmail
          placeholder={"E-mail:"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputPassword
          placeholder={"Senha:"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex justify-end-safe gap-2.5">
          <ButtonLogin />
          <ButtonCancel
            onClick={() => {
              setEmail("");
              setPassword("");
            }}
          />
        </div>
      </form>
    </div>
  );
}
