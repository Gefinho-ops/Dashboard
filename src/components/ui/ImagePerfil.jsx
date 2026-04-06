import sem_foto from "../../assets/images/sem-foto.png";

export default function ImagePerfil({ src, alt }) {
  return (
    <img
      src={src || sem_foto}
      alt={alt || "Imagem de perfil sem foto"}
      className="w-20 h-20 rounded-full border-2 border-green-400"
    />
  );
}
