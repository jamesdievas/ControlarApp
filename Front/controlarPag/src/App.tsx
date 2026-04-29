
import './App.css'

import PessoaForm from "./components/PessoaForm";
import CategoriaForm from "./components/CategoriaForm";
import TransacaoForm from "./components/TransacaoForm";
import RelatoriosPage from "./pages/RelatoriosPage";


function App() {
  return (
    <div>
      <h1>Cadastro Financeiro</h1>
      <PessoaForm />
      <CategoriaForm />
      <TransacaoForm />
      <RelatoriosPage />
    </div>
  );
}


export default App
