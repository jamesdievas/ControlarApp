namespace controlarapp.Model
{
    public class Categoria
    {
        public int Id { get; set; }
        public string Descricao { get; set; }
        public string Finalidade { get; set; } // despesa/receita/ambos
        public ICollection<Transacao> Transacoes { get; set; }

    }
}
