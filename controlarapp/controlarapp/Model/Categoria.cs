using System.Text.Json.Serialization;

namespace controlarapp.Model
{
    public class Categoria
    {
        public int Id { get; set; }
        public string Descricao { get; set; }
        public string Finalidade { get; set; } // despesa/receita/ambos
        [JsonIgnore]
        public List<Transacao> Transacoes { get; set; } = new List<Transacao>();

    }
}
