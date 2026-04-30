using controlarapp.Model;
using controlarapp.Persistence.Repositories;
using controlarapp.Services.Interface;

namespace controlarapp.Services.Class
{
    public class TransacaoService : ITransacaoService
    {
        private readonly UnitOfWork _uow;
        public TransacaoService(UnitOfWork uow)
        { 
            _uow = uow;
        } 

        public async Task<IEnumerable<Transacao>> ListarTransacoes()
        {
           return await _uow.Transacoes.GetAllAsync();
        }

        public async Task<Transacao?> ObterTransacao(int id)
        {
            return await _uow.Transacoes.GetByIdAsync(id);

        }

        public async Task<string?> CriarTransacao(Transacao transacao)
        {
            var pessoa = await _uow.Pessoas.GetByIdAsync(transacao.PessoaId);
            var categoria = await _uow.Categorias.GetByIdAsync(transacao.CategoriaId);

            //Essas validações do lado do Servidor de API aparecem na página tambem.
            if (pessoa == null || categoria == null) return "Pessoa ou Categoria inválida.";
            if (transacao.Valor <= 0) return "Valor deve ser positivo.";
            if (pessoa.Idade < 18 && transacao.Tipo == "receita") return "Menores de idade só podem despesas.";
            if (transacao.Tipo == "despesa" && categoria.Finalidade == "receita") return "Categoria de receita não pode ser usada para despesa.";
            if (transacao.Tipo == "receita" && categoria.Finalidade == "despesa") return "Categoria de despesa não pode ser usada para receita.";

            await _uow.Transacoes.AddAsync(transacao);

            // Aqui o UnitOfWork confirma todas as operações
            await _uow.CompleteAsync();

            return null; // null significa sucesso
        }
    }

}
