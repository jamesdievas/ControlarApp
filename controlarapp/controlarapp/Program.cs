using controlarapp.Data;
using controlarapp.Persistence.Repositories;
using controlarapp.Persistence.Repository.Class;
using controlarapp.Persistence.Repository.Interface;
using controlarapp.Services.Class;
using controlarapp.Services.Interface;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Configuração com SQLite e o nome do arquivo de banco que será criado
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=cadastro.db"));

// Comentário: se quiser usar SQL Server, troque por:
// builder.Services.AddDbContext<AppDbContext>(options =>
//     options.UseSqlServer("Server=localhost;Database=CadastroDB;Trusted_Connection=True;TrustServerCertificate=True"));

builder.Services.AddScoped<IPessoaRepository, PessoaRepository>();
builder.Services.AddScoped<ICategoriaRepository, CategoriaRepository>();
builder.Services.AddScoped<ITransacaoRepository, TransacaoRepository>();

//aqui o UnitOfWork eh registrado no conteiner de injecao de dependencia
// dessa forma, quando o Service pede o UnitOfWork, o ASP.NET injeta automaticamente o contexto e os repositorios
builder.Services.AddScoped<UnitOfWork>();

builder.Services.AddScoped<IPessoaService, PessoaService>();
builder.Services.AddScoped<ICategoriaService, CategoriaService>();
builder.Services.AddScoped<ITransacaoService, TransacaoService>();

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod());
});




var app = builder.Build();
app.UseCors("AllowFrontend");

app.UseSwagger();
app.UseSwaggerUI();

app.MapControllers();
app.Run();

