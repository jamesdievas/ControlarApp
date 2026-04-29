import { useState, useEffect } from "react";
import api from "../api/api";

interface Pessoa {
  id: number;
  nome: string;
}

interface Categoria {
    id: number;
    descricao: string;
}

export default function TransacaoForm() {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState<number>(0);
  const [tipo, setTipo] = useState("despesa");
  const [pessoaId, setPessoaId] = useState<number>(0);
  const [categoriaId, setCategoriaId] = useState<number>(0);

  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias]= useState<Categoria[]>([]);

  useEffect(() => {
    const fetchPessoas = async () => {
      const res = await api.get("api/pessoa");
      //console.log(res.data); usei o console como teste para ver o conteudo de res.data
      setPessoas(res.data);
    };
    const fetchCategorias = async () =>{
        const res = await api.get("api/categoria");
        setCategorias(res.data);
    }
    fetchPessoas();
    fetchCategorias();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try{
        const res = await api.post("api/transacao", {
            descricao,
            valor,
            tipo,
            pessoaId,
            categoriaId
        });
        if (res.status === 200) {
        alert("Transação cadastrada!");
        setDescricao("");  //aqui eu aproveito para reuniciar todas as variaveis do meu objeto.
        setValor(0);
        setTipo("Despesa");
        setPessoaId(0);
        setCategoriaId(0);
        }

    }catch(error: any){
        alert("Erro ao cadastrar a transaçao: "+ error.response?.data)
    }

  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />
      <input
        type="number"
        placeholder="Valor"
        value={valor}
        onChange={(e) => setValor(Number(e.target.value))}
      />
      <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
        <option value="despesa">Despesa</option>
        <option value="receita">Receita</option>
      </select>

      {/* Select de pessoas pelo nome */}
      <select
        value={pessoaId}
        onChange={(e) => setPessoaId(Number(e.target.value))}
      >
        <option value={0}>Selecione uma pessoa</option>
        {pessoas.map((p) => (
          <option key={p.id} value={p.id}>
            {p.nome}
          </option>
        ))}
      </select>

    {/* seleciona a Categoria pela descrição */}
    <select 
        value={categoriaId}
        onChange={(e) => setCategoriaId(Number(e.target.value))}
    >
        <option value={0}>Selecione uma Categoria</option>
        {categorias.map((c) => (
            <option key={c.id}  value={c.id}>
                {c.descricao}
            </option>

        ))}
    </select>
      {/* <input
        type="number"
        placeholder="CategoriaId"
        value={categoriaId}
        onChange={(e) => setCategoriaId(Number(e.target.value))}
      /> */}
      <button type="submit">Cadastrar Transação</button>
    </form>
  );
}
