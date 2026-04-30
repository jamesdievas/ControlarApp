import { useEffect, useState } from "react";
import api from "../api/api";

interface Categoria {
  id: number;
  descricao: string;
  finalidade: string;
}

export default function CategoriaForm() {
  const [descricao, setDescricao] = useState("");
  const [finalidade, setFinalidade] = useState("despesa");
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // Carregar categorias
  const carregarCategorias = async () => {
    const response = await api.get<Categoria[]>("api/categoria");
    setCategorias(response.data);
  };

  useEffect(() => {
    carregarCategorias();
  }, []);

  // Criar ou atualizar
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editandoId) {
      await api.put(`api/categoria/${editandoId}`, {
        id : editandoId,
        descricao,
        finalidade,
      });
      setEditandoId(null);
    } else {
      await api.post("api/categoria", { descricao, finalidade });
    }

    setDescricao("");
    setFinalidade("despesa");
    carregarCategorias();
  };

  // Excluir
  const handleDelete = async (id: number) => {
    if (!window.confirm("Deseja excluir esta categoria?")) return;

    await api.delete(`api/categoria/${id}`);
    carregarCategorias();
  };

  // Editar
  const handleEdit = (categoria: Categoria) => {
    setEditandoId(categoria.id);
    setDescricao(categoria.descricao);
    setFinalidade(categoria.finalidade);
  };

  return (
    <div>
      <h2>{editandoId ? "Editar Categoria" : "Cadastrar Categoria"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />

        <select
          value={finalidade}
          onChange={(e) => setFinalidade(e.target.value)}
        >
          <option value="despesa">Despesa</option>
          <option value="receita">Receita</option>
          <option value="ambos">Ambos</option>
        </select>

        <button type="submit">
          {editandoId ? "Atualizar" : "Cadastrar"}
        </button>

        {editandoId && (
          <button
            type="button"
            onClick={() => {
              setEditandoId(null);
              setDescricao("");
              setFinalidade("despesa");
            }}
          >
            Cancelar
          </button>
        )}
      </form>

      <hr />

      <h2>Lista de Categorias Cadastradas</h2>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Descrição</th>
            <th>Finalidade</th>
            <th>Editar</th>
            <th>Excluir</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((c) => (
            <tr key={c.id}>
              <td>{c.descricao}</td>
              <td>{c.finalidade}</td>
              <td>
                <button onClick={() => handleEdit(c)}>Editar</button>
              </td>
              <td>
                <button onClick={() => handleDelete(c.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}