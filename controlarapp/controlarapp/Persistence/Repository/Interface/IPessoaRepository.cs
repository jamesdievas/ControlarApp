using controlarapp.Model;

namespace controlarapp.Persistence.Repository.Interface
{
    public interface IPessoaRepository
    {
        //Lista todas as infos / as pessoas cadastradas 
        Task<IEnumerable<Pessoa>> GetAllAsync();
        //Busca as infos das pessoas cadastradas por Id
        Task<Pessoa?> GetByIdAsync(int id);
        //Adiciona um novo registro de pessoa ah lista
        Task AddAsync(Pessoa pessoa);

        // atualiza as informacoes da pessoa
        Task UpdateAsync(Pessoa pessoa);
        //Remove do banco o registro da pessoa desejada
        Task DeleteAsync(Pessoa pessoa);
    }
}
