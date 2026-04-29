import { useState } from "react";
import api from "../api/api";

export default function PessoaForm() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState<number>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("api/pessoa", { nome, idade });
    setNome("");
    setIdade(0);
    alert("Pessoa cadastrada!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="number"
        placeholder="Idade"
        value={idade}
        onChange={(e) => setIdade(Number(e.target.value))}
      />
      <button type="submit">Cadastrar Pessoa</button>
    </form>
  );
}
