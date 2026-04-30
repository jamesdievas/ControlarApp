using controlarapp.Data;
using controlarapp.Model;
using controlarapp.Persistence.Repository.Interface;
using Microsoft.EntityFrameworkCore;

namespace controlarapp.Persistence.Repository.Class
{
    public class PessoaRepository : IPessoaRepository
    {
        private readonly AppDbContext _context;

        //algumas funcoes e metodos construtores estao declarados(as)/implementadas(os) de formas diferentes para mostrar um pouco das minhas habilidades
        public PessoaRepository(AppDbContext context) => _context = context;

        public async Task<IEnumerable<Pessoa>> GetAllAsync() =>
            await _context.Pessoas.Include(p => p.Transacoes).ToListAsync();

        public async Task<Pessoa?> GetByIdAsync(int id) =>
            await _context.Pessoas.Include(p => p.Transacoes).FirstOrDefaultAsync(p => p.Id == id);

        public async Task AddAsync(Pessoa pessoa)
        {
            _context.Pessoas.Add(pessoa);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(Pessoa pessoa)
        {
            _context.Entry(pessoa).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Pessoa pessoa)
        {
            _context.Pessoas.Remove(pessoa);
            await _context.SaveChangesAsync();
        }
    }

}
