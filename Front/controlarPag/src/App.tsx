import { useState, lazy, Suspense } from "react";

// usei o React.Lazy + Suspense para que o código de cada forms seja carregado ao clicar no botão, dessa forma se uma informacao nova
// for inserida em um formulário, será carregada no outro quando clicar no botão

const PessoaForm = lazy(() => import("./components/PessoaForm"));
const CategoriaForm = lazy(() => import("./components/CategoriaForm"));
const TransacaoForm = lazy(() => import("./components/TransacaoForm"));
const RelatoriosPage = lazy(() => import("./pages/RelatoriosPage"));

function App() {
  const [formAtivo, setFormAtivo] = useState(null);

  const renderForm = () => {
    switch (formAtivo) {
      case "pessoa":
        return <PessoaForm />;
      case "categoria":
        return <CategoriaForm />;
      case "transacao":
        return <TransacaoForm />;
      case "relatorio":
        return <RelatoriosPage />;
      default:
        return <p>Selecione uma opção acima</p>;
    }
  };

  return (
    <div>
      <h1>Controlar - Saude Financeira do Lar</h1>

      <button onClick={() => setFormAtivo("pessoa")}>Pessoa</button>
      <button onClick={() => setFormAtivo("categoria")}>Categoria</button>
      <button onClick={() => setFormAtivo("transacao")}>Transação</button>
      <button onClick={() => setFormAtivo("relatorio")}>Relatórios</button>

      <hr />

      <Suspense fallback={<p>Carregando...</p>}>
        {renderForm()}
      </Suspense>
    </div>
  );
}

export default App;