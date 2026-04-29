using System.Text.Json.Serialization;

namespace controlarapp.Model
{
    public class Transacao
    {
        public int Id { get; set; }
        public string Descricao { get; set; }
        public decimal Valor { get; set; }
        public string Tipo { get; set; } // despesa/receita
        public int CategoriaId { get; set; }
        [JsonIgnore]
        public Categoria? Categoria { get; set; }
        public int PessoaId { get; set; }
        [JsonIgnore]
        public Pessoa? Pessoa { get; set; }

    }
}
