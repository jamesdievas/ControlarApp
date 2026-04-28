using controlarapp.Model;
using controlarapp.Persistence.Repositories;
using controlarapp.Services.Interface;

namespace controlarapp.Services.Class
{
    public class PessoaService : IPessoaService
    {
        private readonly UnitOfWork _uow;
        public PessoaService(UnitOfWork uow) => _uow = uow;

        public async Task<IEnumerable<Pessoa>> ListarPessoas() => await _uow.Pessoas.GetAllAsync();
        public async Task<Pessoa?> ObterPessoa(int id) => await _uow.Pessoas.GetByIdAsync(id);

        public async Task<Pessoa> CriarPessoa(Pessoa pessoa)
        {
            await _uow.Pessoas.AddAsync(pessoa);
            await _uow.CompleteAsync();
            return pessoa;
        }

        public async Task AtualizarPessoa(Pessoa pessoa)
        {
            await _uow.Pessoas.UpdateAsync(pessoa);
            await _uow.CompleteAsync();
        }

        public async Task DeletarPessoa(int id)
        {
            var pessoa = await _uow.Pessoas.GetByIdAsync(id);
            if (pessoa != null)
            {
                await _uow.Pessoas.DeleteAsync(pessoa);
                await _uow.CompleteAsync();
            }
        }
    }

}
