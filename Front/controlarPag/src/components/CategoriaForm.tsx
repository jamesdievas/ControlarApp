import { useState } from "react";
import api from "../api/api";

export default function CategoriaForm() {
  const [descricao, setDescricao] = useState("");
  const [finalidade, setFinalidade] = useState("despesa");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("api/categoria", { descricao, finalidade });
    setDescricao("");
    setFinalidade("despesa");
    alert("Categoria cadastrada!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />
      <select value={finalidade} onChange={(e) => setFinalidade(e.target.value)}>
        <option value="despesa">Despesa</option>
        <option value="receita">Receita</option>
        <option value="ambos">Ambos</option>
      </select>
      <button type="submit">Cadastrar Categoria</button>
    </form>
  );
}
