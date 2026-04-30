using controlarapp.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace controlarapp.Controllers
{

    [ApiController]
    [Route("api/relatorio")]
    public class RelatorioController : ControllerBase
    {
        private readonly AppDbContext _context;
        //public RelatorioController(AppDbContext context) => _context = context;
        public RelatorioController(AppDbContext context)
        {
            _context = context;
        }



        [HttpGet("totais-pessoas")]
        public async Task<ActionResult> TotaisPorPessoa()
        {
            var pessoas = await _context.Pessoas.Include(p => p.Transacoes).ToListAsync();

            var resultado = pessoas.Select(p => new
            {
                Pessoa = p.Nome,
                Receitas = p.Transacoes.Where(t => t.Tipo == "receita").Sum(t => t.Valor),
                Despesas = p.Transacoes.Where(t => t.Tipo == "despesa").Sum(t => t.Valor),
                Saldo = p.Transacoes.Where(t => t.Tipo == "receita").Sum(t => t.Valor)
                       - p.Transacoes.Where(t => t.Tipo == "despesa").Sum(t => t.Valor)
            }).ToList();

            var totalGeral = new
            {
                Receitas = resultado.Sum(r => r.Receitas),
                Despesas = resultado.Sum(r => r.Despesas),
                Saldo = resultado.Sum(r => r.Saldo)
            };

            return Ok(new { Pessoas = resultado, TotalGeral = totalGeral });
        }

        [HttpGet("totais-categorias")]
        public async Task<ActionResult> TotaisPorCategoria()
        {
            var categorias = await _context.Categorias.Include(c => c.Transacoes).ToListAsync();

            var resultado = categorias.Select(c => new
            {
                Categoria = c.Descricao,
                Receitas = c.Transacoes.Where(t => t.Tipo == "receita").Sum(t => t.Valor),
                Despesas = c.Transacoes.Where(t => t.Tipo == "despesa").Sum(t => t.Valor),
                Saldo = c.Transacoes.Where(t => t.Tipo == "receita").Sum(t => t.Valor)
                       - c.Transacoes.Where(t => t.Tipo == "despesa").Sum(t => t.Valor)
            }).ToList();

            var totalGeral = new
            {
                Receitas = resultado.Sum(r => r.Receitas),
                Despesas = resultado.Sum(r => r.Despesas),
                Saldo = resultado.Sum(r => r.Saldo)
            };

            return Ok(new { Categorias = resultado, TotalGeral = totalGeral });
        }

    }
}
