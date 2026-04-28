using controlarapp.Model;

namespace controlarapp.Services.Interface
{
    public interface IPessoaService
    {
        Task<IEnumerable<Pessoa>> ListarPessoas();
        Task<Pessoa?> ObterPessoa(int id);
        Task<Pessoa> CriarPessoa(Pessoa pessoa);
        Task AtualizarPessoa(Pessoa pessoa);
        Task DeletarPessoa(int id);

    }
}
