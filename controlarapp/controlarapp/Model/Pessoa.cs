using System.Text.Json.Serialization;

namespace controlarapp.Model
{
    public class Pessoa
    {
        public int Id { get; set; }
        public string Nome { get; set; }
        public int Idade { get; set; }
        //public ICollection<Transacao> Transacoes { get; set; }
        [JsonIgnore]
        public List<Transacao> Transacoes { get; set; } = new List<Transacao>();  // optei por fazer com o liste pra ser mais claro

    }
}
