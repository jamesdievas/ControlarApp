using controlarapp.Model;
using controlarapp.Services.Interface;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace controlarapp.Controllers
{
    [ApiController]
    [Route("api/transacao")]
    public class TransacaoController : ControllerBase
    {
        private readonly ITransacaoService _service;
       // public TransacaoController(ITransacaoService service) => _service = service;
        public TransacaoController(ITransacaoService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Transacao>>> Get() =>
            Ok(await _service.ListarTransacoes());

        [HttpGet("{id}")]
        public async Task<ActionResult<Transacao>> GetById(int id)
        {
            var transacao = await _service.ObterTransacao(id);
            if (transacao == null) return NotFound();
            return Ok(transacao);
        }

        [HttpPost]
        public async Task<ActionResult> Post(Transacao transacao)
        {
            var erro = await _service.CriarTransacao(transacao);
            if (erro != null) return BadRequest(erro);
            return Ok(transacao);
        }
    }

}
