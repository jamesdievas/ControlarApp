import { useEffect, useState } from "react";
import api from "../api/api";

export default function RelatoriosPage() {
  const [pessoas, setPessoas] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]);

  useEffect(() => {
    api.get("api/relatorio/totais-pessoas").then((res) => setPessoas(res.data.pessoas));
    api.get("api/relatorio/totais-categorias").then((res) => setCategorias(res.data.categorias));
  }, []);

  return (
    <div>
      <h2>Totais por Pessoa</h2>
      <ul>
        {pessoas.map((p, i) => (
          <li key={i}>
            {p.pessoa} - Receitas: {p.receitas} - Despesas: {p.despesas} - Saldo: {p.saldo}
          </li>
        ))}
      </ul>

      <h2>Totais por Categoria</h2>
      <ul>
        {categorias.map((c, i) => (
          <li key={i}>
            {c.categoria} - Receitas: {c.receitas} - Despesas: {c.despesas} - Saldo: {c.saldo}
          </li>
        ))}
      </ul>
    </div>
  );
}
