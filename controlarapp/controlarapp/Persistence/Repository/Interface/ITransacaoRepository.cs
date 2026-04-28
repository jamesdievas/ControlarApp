using controlarapp.Model;

namespace controlarapp.Persistence.Repository.Interface
{
    public interface ITransacaoRepository
    {
        //Lista todas as Transacoes
        Task<IEnumerable<Transacao>> GetAllAsync();
        //Busca uma transacao por Id
        Task<Transacao?> GetByIdAsync(int id);
        //Adiciona uma trasacao a tabela do banco
        Task AddAsync(Transacao transacao);
    }

}
