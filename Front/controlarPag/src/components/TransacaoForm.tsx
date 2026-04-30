import { useEffect, useState } from "react";
import api from "../api/api";

interface Pessoa {
  id: number;
  nome: string;
}

interface Categoria {
  id: number;
  descricao: string;
}

interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: string;
  pessoaId: number;
  categoriaId: number;
}

export default function TransacaoForm() {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState<number>(0);
  const [tipo, setTipo] = useState("despesa");
  const [pessoaId, setPessoaId] = useState<number>(0);
  const [categoriaId, setCategoriaId] = useState<number>(0);

  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // Carrega dados
  const carregarDados = async () => {
    const [resPessoas, resCategorias, resTransacoes] = await Promise.all([
      api.get("api/pessoa"),
      api.get("api/categoria"),
      api.get("api/transacao"),
    ]);

    setPessoas(resPessoas.data);
    setCategorias(resCategorias.data);
    setTransacoes(resTransacoes.data);
  };

  useEffect(() => {
    carregarDados();
  }, []);

  // Criar ou atualizar
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editandoId) {
        await api.put(`api/transacao/${editandoId}`, {
        id: editandoId,
        descricao,
        valor,
        tipo,
        pessoaId,
        categoriaId,
        });

      setEditandoId(null);
    } else {
        await api.post("api/transacao", {
            descricao,
            valor,
            tipo,
            pessoaId,
            categoriaId,
        });
    }

    setDescricao("");
    setValor(0);
    setTipo("despesa");
    setPessoaId(0);
    setCategoriaId(0);

    carregarDados();
  };

  // Lookup
  const getPessoaNome = (id: number) =>
    pessoas.find((p) => p.id === id)?.nome || "—";

  const getCategoriaDescricao = (id: number) =>
    categorias.find((c) => c.id === id)?.descricao || "—";

  return (
    <div>
      <h2>{editandoId ? "Editar Transação" : "Cadastrar Transação"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Valor"
          value={valor}
          onChange={(e) => setValor(Number(e.target.value))}
          required
        />

        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="despesa">Despesa</option>
          <option value="receita">Receita</option>
        </select>

        <select value={pessoaId} onChange={(e) => setPessoaId(Number(e.target.value))}>
          <option value={0}>Selecione uma pessoa</option>
          {pessoas.map((p) => (
            <option key={p.id} value={p.id}>{p.nome}</option>
          ))}
        </select>

        <select value={categoriaId} onChange={(e) => setCategoriaId(Number(e.target.value))}>
          <option value={0}>Selecione uma categoria</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.descricao}</option>
          ))}
        </select>

        <button type="submit">
          {editandoId ? "Atualizar" : "Cadastrar"}
        </button>

        {editandoId && (
          <button type="button" onClick={() => setEditandoId(null)}>
            Cancelar
          </button>
        )}
      </form>

      <hr />

      <h2>Lista de Transações Cadastradas</h2>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Descrição</th>
            <th>Valor</th>
            <th>Tipo</th>
            <th>Pessoa</th>
            <th>Categoria</th>
          </tr>
        </thead>
        <tbody>
          {transacoes.map((t) => (
            <tr key={t.id}>
              <td>{t.descricao}</td>
              <td>{t.valor}</td>
              <td>{t.tipo}</td>
              <td>{getPessoaNome(t.pessoaId)}</td>
              <td>{getCategoriaDescricao(t.categoriaId)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      </div>

      
    </div>
  );
}