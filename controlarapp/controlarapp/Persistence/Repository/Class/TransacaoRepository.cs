using controlarapp.Data;
using controlarapp.Model;
using controlarapp.Persistence.Repository.Interface;
using Microsoft.EntityFrameworkCore;

namespace controlarapp.Persistence.Repository.Class
{
    public class TransacaoRepository : ITransacaoRepository
    {
        private readonly AppDbContext _context;
        public TransacaoRepository(AppDbContext context) => _context = context;

        public async Task<IEnumerable<Transacao>> GetAllAsync() =>
            await _context.Transacoes.Include(t => t.Pessoa).Include(t => t.Categoria).ToListAsync();

        public async Task<Transacao?> GetByIdAsync(int id) =>
            await _context.Transacoes.Include(t => t.Pessoa).Include(t => t.Categoria).FirstOrDefaultAsync(t => t.Id == id);

        public async Task AddAsync(Transacao transacao)
        {
            _context.Transacoes.Add(transacao);
            await _context.SaveChangesAsync();
        }
    }

}
