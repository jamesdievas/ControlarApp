using controlarapp.Data;
using controlarapp.Model;
using controlarapp.Persistence.Repository.Interface;
using Microsoft.EntityFrameworkCore;

namespace controlarapp.Persistence.Repositories
{
    public class UnitOfWork : IDisposable
    {
        private readonly AppDbContext _context;

        public IPessoaRepository Pessoas { get; }
        public ICategoriaRepository Categorias { get; }
        public ITransacaoRepository Transacoes { get; }

        // aqui é feita a centralização/ agrupar os repositorios do DbContext
        public UnitOfWork(AppDbContext context,
                          IPessoaRepository pessoaRepo,
                          ICategoriaRepository categoriaRepo,
                          ITransacaoRepository transacaoRepo)
        {
            _context = context;
            Pessoas = pessoaRepo;
            Categorias = categoriaRepo;
            Transacoes = transacaoRepo;
        }

        //o "CompleteAsync é usado pra chamar o SaveChangesAsync que eho methodo confirma a realizacao das diversas operações ( Add, Update, Detele) no DbContext
        //
        public async Task<int> CompleteAsync() => await _context.SaveChangesAsync();

        public void Dispose() => _context.Dispose();
    }

}
