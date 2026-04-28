using controlarapp.Model;

namespace controlarapp.Services.Interface
{
    public interface ICategoriaService
    {
        Task<IEnumerable<Categoria>> ListarCategorias();
        Task<Categoria?> ObterCategoria(int id);
        Task<Categoria> CriarCategoria(Categoria categoria);
        Task AtualizarCategoria(Categoria categoria);
        Task DeletarCategoria(int id);

    }
}
