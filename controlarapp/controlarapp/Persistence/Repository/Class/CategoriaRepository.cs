using controlarapp.Data;
using controlarapp.Model;
using controlarapp.Persistence.Repository.Interface;
using Microsoft.EntityFrameworkCore;

namespace controlarapp.Persistence.Repository.Class
{
    public class CategoriaRepository : ICategoriaRepository
    {
        private readonly AppDbContext _context;
        public CategoriaRepository(AppDbContext context) => _context = context;

        public async Task<IEnumerable<Categoria>> GetAllAsync() =>
            await _context.Categorias.Include(c => c.Transacoes).ToListAsync();

        public async Task<Categoria?> GetByIdAsync(int id) =>
            await _context.Categorias.Include(c => c.Transacoes).FirstOrDefaultAsync(c => c.Id == id);

        public async Task AddAsync(Categoria categoria)
        {
            _context.Categorias.Add(categoria);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(Categoria categoria)
        {
            _context.Entry(categoria).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Categoria categoria)
        {
            _context.Categorias.Remove(categoria);
            await _context.SaveChangesAsync();
        }
    }

}
