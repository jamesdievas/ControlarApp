using controlarapp.Model;
using controlarapp.Persistence.Repositories;
using controlarapp.Services.Interface;

namespace controlarapp.Services.Class
{
    public class CategoriaService : ICategoriaService
    {
        private readonly UnitOfWork _uow;
        public CategoriaService(UnitOfWork uow) => _uow = uow;

        public async Task<IEnumerable<Categoria>> ListarCategorias() => await _uow.Categorias.GetAllAsync();
        public async Task<Categoria?> ObterCategoria(int id) => await _uow.Categorias.GetByIdAsync(id);

        public async Task<Categoria> CriarCategoria(Categoria categoria)
        {
            await _uow.Categorias.AddAsync(categoria);
            await _uow.CompleteAsync();
            return categoria;
        }

        public async Task AtualizarCategoria(Categoria categoria)
        {
            await _uow.Categorias.UpdateAsync(categoria);
            await _uow.CompleteAsync();
        }

        public async Task DeletarCategoria(int id)
        {
            var categoria = await _uow.Categorias.GetByIdAsync(id);
            if (categoria != null)
            {
                await _uow.Categorias.DeleteAsync(categoria);
                await _uow.CompleteAsync();
            }
        }
    }

}
