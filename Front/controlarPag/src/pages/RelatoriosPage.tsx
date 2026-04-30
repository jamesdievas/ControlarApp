import { useEffect, useState } from "react";
import api from "../api/api";

interface RelatorioPessoa {
  pessoa: string;
  receitas: number;
  despesas: number;
  saldo: number;
}

interface RelatorioCategoria {
  categoria: string;
  receitas: number;
  despesas: number;
  saldo: number;
}

export default function RelatoriosPage() {
  const [pessoas, setPessoas] = useState<RelatorioPessoa[]>([]);
  const [categorias, setCategorias] = useState<RelatorioCategoria[]>([]);

  useEffect(() => {
    api
      .get("api/relatorio/totais-pessoas")
      .then((res) => setPessoas(res.data.pessoas));

    api
      .get("api/relatorio/totais-categorias")
      .then((res) => setCategorias(res.data.categorias));
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Totais por Pessoa</h2>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>Pessoa</th>
              <th>Receitas</th>
              <th>Despesas</th>
              <th>Saldo</th>
            </tr>
          </thead>
          <tbody>
            {pessoas.map((p, i) => (
              <tr key={i}>
                <td>{p.pessoa}</td>
                <td>{p.receitas}</td>
                <td>{p.despesas}</td>
                <td>{p.saldo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ marginTop: "40px" }}>Totais por Categoria</h2>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>Categoria</th>
              <th>Receitas</th>
              <th>Despesas</th>
              <th>Saldo</th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((c, i) => (
              <tr key={i}>
                <td>{c.categoria}</td>
                <td>{c.receitas}</td>
                <td>{c.despesas}</td>
                <td>{c.saldo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}