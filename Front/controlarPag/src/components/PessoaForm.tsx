import { useEffect, useState } from "react";
import api from "../api/api";

interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export default function PessoaForm() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState<number>(0);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // Carregar lista
  const carregarPessoas = async () => {
    const response = await api.get<Pessoa[]>("api/pessoa");
    setPessoas(response.data);
  };

  useEffect(() => {
    carregarPessoas();
  }, []);

  // Criar ou atualizar
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editandoId) {
      await api.put(`api/pessoa/${editandoId}`, {
        id : editandoId,
        nome,
        idade,
      });
      setEditandoId(null);
    } else {
      await api.post("api/pessoa", { nome, idade });
    }

    setNome("");
    setIdade(0);
    carregarPessoas();
  };

  // Excluir
  const handleDelete = async (id: number) => {
    if (!window.confirm("Deseja excluir esta pessoa?")) return;

    await api.delete(`api/pessoa/${id}`);
    carregarPessoas();
  };

  // Carregar dados para edição
  const handleEdit = (pessoa: Pessoa) => {
    setEditandoId(pessoa.id);
    setNome(pessoa.nome);
    setIdade(pessoa.idade);
  };

  return (
    <div>
      <h2>{editandoId ? "Editar Pessoa" : "Cadastrar Pessoa"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Idade"
          value={idade}
          onChange={(e) => setIdade(Number(e.target.value))}
          required
        />

        <button type="submit">
          {editandoId ? "Atualizar" : "Cadastrar"}
        </button>

        {editandoId && (
          <button
            type="button"
            onClick={() => {
              setEditandoId(null);
              setNome("");
              setIdade(0);
            }}
          >
            Cancelar
          </button>
        )}
      </form>

      <hr />
      <h2>Lista de Pessoas Cadastradas</h2>
     <div style={{ display: "flex", justifyContent: "center" }}>
        

        <table border={1} cellPadding={8}>
            <thead>
            <tr>
                <th>Nome</th>
                <th>Idade</th>
                <th>Editar</th>
                <th>Excluir</th>
            </tr>
            </thead>
            <tbody>
            {pessoas.map((p) => (
                <tr key={p.id}>
                <td>{p.nome}</td>
                <td>{p.idade}</td>
                <td>
                    <button onClick={() => handleEdit(p)}>Editar</button>  
                </td>
                <td>
                    <button onClick={() => handleDelete(p.id)}>Excluir</button>
                </td>
                </tr>
            ))}
            </tbody>
        </table>

     </div>
      
    </div>
  );
}