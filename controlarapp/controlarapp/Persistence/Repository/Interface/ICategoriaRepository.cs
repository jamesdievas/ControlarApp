using controlarapp.Model;

namespace controlarapp.Persistence.Repository.Interface
{
    public interface ICategoriaRepository
    {
        //Lista todas as Categorias Cadastradas
        Task<IEnumerable<Categoria>> GetAllAsync();
        // Busca a Categoria Oir Id
        Task<Categoria?> GetByIdAsync(int id);
        //Adiciona uma nova Categoria
        Task AddAsync(Categoria categoria);
        //Atualiza as informacoes de uma categoria
        Task UpdateAsync(Categoria categoria);
        //Remove do banco a Cadegoria desejada
        Task DeleteAsync(Categoria categoria);
    }

}
