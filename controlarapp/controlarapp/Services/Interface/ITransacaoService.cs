using controlarapp.Model;

namespace controlarapp.Services.Interface
{
    public interface ITransacaoService
    {
        Task<IEnumerable<Transacao>> ListarTransacoes();
        Task<Transacao?> ObterTransacao(int id);
        Task<string?> CriarTransacao(Transacao transacao);

    }
}
