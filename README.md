# ControlarApp
Controle seus gastos residenciais em um só lugar
 - Nesse repositório eu salvei o Back ( Pasta controlarapp -> ASP.NET Core Web API) e o Front (pasta Frot->React + TypeScript )



## Descrição do pedido
	1- Cadastro de Pessoas
		deve implementar o cadastro com o GRUD completo: Create, edit/UPdate, delete and List
		no caso de delete de pessoa, todas as transações dessa pessoa deverão ser apagadas.
		o Cadastro da pessoa deverá conter:
		- Identificador ( deve ser um valor único gerado automaticamente);
		- Nome ( texto com tamanho máximo de 200);
		- idade

	2- Cadastro de Categorias
		deve implementar o cadastro com o GRUD completo: Create, edit/UPdate, delete and List 
		O cadastro da categoria deverá conter:
		- Identificador ( deve ser um valor único gerado automaticamente)
		- Descrição ( texto com tamanho máximo de 400);
		- Finalidade ( despesa/receita/ambos)

	3- Cadastro de transações
		deve implementar o cadastro com o GRUD completo: Create and List
		Caso o usuário informe um menor de idade (menor de 18), apenas despesas deverão ser aceitas.
		O cadastro de transação deverá conter:
		- Identificador (deve ser um valor único gerado automaticamente);
		- Descrição (texto com tamanho máximo de 400);
		- Valor (número positivo);
		- Tipo (despesa/receita);
		- Categoria: restringir a utilização de categorias conforme o valor definido no campo finalidade. Ex.: se o tipo da transação é despesa, não poderá utilizar uma categoria que tenha a finalidade receita.
		- Pessoa (identificador da pessoa do cadastro anterior);

	4- Consulta de totais por pessoa:
		Deverá listar todas as pessoas cadastradas, exibindo o total de receitas, despesas e o saldo (receita – despesa) de cada uma.
		Ao final da listagem anterior, deverá exibir o total geral de todas as pessoas incluindo o total de receitas, total de despesas e o saldo líquido. 

	5- Consulta de totais por categoria
		Deverá listar todas as categorias cadastradas, exibindo o total de receitas, despesas e o saldo (receita – despesa) de cada uma.
		Ao final da listagem anterior, deverá exibir o total geral de todas as categorias incluindo o total de receitas, total de despesas e o saldo líquido. 
	- Nesse repositório eu salvei o Back ( Pasta controlarapp -> ASP.NET Core Web API) e o Front (pasta Frot->React + TypeScript  )

## Descrição do pedido
	1- Cadastro de Pessoas
	    deve implementar o cadastro com o GRUD completo: Create, edit/UPdate, delete and List
	    no caso de delete de pessoa, todas as transações dessa pessoa deverão ser apagadas.
	    o Cadastro da pessoa deverá conter:
	    - Identificador ( deve ser um valor único gerado automaticamente);
	    - Nome ( texto com tamanho máximo de 200);
	    - idade
	
	2- Cadastro de Categorias
	    deve implementar o cadastro com o GRUD completo: Create, edit/UPdate, delete and List 
	    O cadastro da categoria deverá conter:
	    - Identificador ( deve ser um valor único gerado automaticamente)
	    - Descrição ( texto com tamanho máximo de 400);
	    - Finalidade ( despesa/receita/ambos)
	
	3- Cadastro de transações
	    deve implementar o cadastro com o GRUD completo: Create and List
	    Caso o usuário informe um menor de idade (menor de 18), apenas despesas deverão ser aceitas.
	    O cadastro de transação deverá conter:
	    - Identificador (deve ser um valor único gerado automaticamente);
	    - Descrição (texto com tamanho máximo de 400);
	    - Valor (número positivo);
	    - Tipo (despesa/receita);
	    - Categoria: restringir a utilização de categorias conforme o valor definido no campo finalidade. Ex.: se o tipo da transação é despesa, não poderá utilizar uma categoria que tenha a finalidade receita.
	    - Pessoa (identificador da pessoa do cadastro anterior);
	
	4- Consulta de totais por pessoa:
	    Deverá listar todas as pessoas cadastradas, exibindo o total de receitas, despesas e o saldo (receita – despesa) de cada uma.
	    Ao final da listagem anterior, deverá exibir o total geral de todas as pessoas incluindo o total de receitas, total de despesas e o saldo líquido. 
	
	5- Consulta de totais por categoria
	    Deverá listar todas as categorias cadastradas, exibindo o total de receitas, despesas e o saldo (receita – despesa) de cada uma.
	    Ao final da listagem anterior, deverá exibir o total geral de todas as categorias incluindo o total de receitas, total de despesas e o saldo líquido. 

## Comentarios sobre a estrutura que usei.
	- 
## Passos para Desevolver a API
	-Abrir o Visual Studio 22
		- New Project
			- Escolha:ASP.NET Core Web API
				- Next
					-Escolha a configuração
						-Project name:controlarApp
						- Location: Escolha o local do PC / Repositório onde deseja salvar o projeto
						- Authentication: None
						- Configure for HTTPS: marcado
						- Use controllers: marcado
						- agora é só finalizar e começar a brincar
					- Recomendo instalar de primeira os pacotes necessários
						- Tools → NuGet Package Manager → Package Manager Console
							- Install-Package Microsoft.EntityFrameworkCore
							- Install-Package Microsoft.EntityFrameworkCore.Sqlite ( usei porque no meu caso era a melhor solução uma vez que não poderia usar o SQL Server ou outra solucao local)
							- Install-Package Microsoft.EntityFrameworkCore.Tools
					- Configurar o AppDbContext.cs
					- Configurar o Program.cs
						- precisei configurar o banco dessa forma.
							// SQLite
							builder.Services.AddDbContext<AppDbContext>(options =>
								options.UseSqlite("Data Source=cadastro.db"));

							// SQL Server (comentado como exemplo)
							builder.Services.AddDbContext<AppDbContext>(options =>
								options.UseSqlServer("Server=localhost;Database=CadastroDB;Trusted_Connection=True;TrustServerCertificate=True"));
								
							- Usei SQLite no exemplo apenas para simplificar a configuração: ele cria um arquivo local (cadastro.db) sem precisar instalar ou configurar servidor de banco de dados. Isso facilita para quem está começando ou quer testar rapidamente a API.

							- Mas se você quiser usar SQL Server (que é mais comum em ambientes corporativos), basta trocar a configuração do banco no Program.cs e instalar o pacote certo.
		
								
					- Criar o banco ( Cadastro.db)
						- Add-Migration InitialCreate
						-Update-Database
					- Ligar a API ao React +TypeScript
				
	//algumas funcoes e metodos construtores estao declarados(as)/implementadas(os) de formas diferentes para mostrar um pouco das minhas habilid
		
		++### Pensar em uma forma de lançar a parte do front junto com o inicio da API ( no controller, ou algo parecido)

	## Nota: Usei o UitOfWork no Repository porque entendi que facilitaria o desevolvimento
		- Ele garante que várias operações em repositoris diferentes sejam tratadas como uma única unidade de trabalho, com um único saveChanges() no final.
			- Ele me garatiu:
				- Consistências em Transações
				- Separação clara entre os repositórios
					- Sem o uso do UnitOfWork o Service vira uma confus~~ao generalizada, com vários savaChanges().
				- Facilita os testes do lado de Servidor.
				- Me permite escalar o sistema depois com facilidade.



## Preparação para instalar e Rodar o React + TypeScript Page
	1- Instalar o Node.js :
		Baixe e instale o Node.js LTS.
		- Depois confirme a instalação
			roda esse comandos no cmd: 
				-> node -v
				-> npm -v
	2- Criar o projeto React + TypeScript com Vite
		- Entrar na pasta onde deseja salvar o projeto: React + TypeScript 
			- abrir o cmd/ poweShell
				- rodar esse comando ( Isso cria a estrutura básica do projeto React com TypeScript):
					- npm create vite@latest frontend -- --template react-ts
						- Entra na pasta ou no repositório que deseja salvar o projeto Front
							- npm install 
						- se necessário, roda esse comando na pasta onde o projeto em React: npm install
				- Esse comando Roda o servidor de desevolvimento do front e disponibiliza o front em um endereço local: 
					-npm run dev
				- agora é só desevolver
	

	-Front-End
		no arquivo src/api/api.ts
			precisará garantir que o endereço seja o localhost que o teu .NET irá infromar na hora que rodar, pode ser que mude, mas também pode ser que não
		
				baseURL: "https://localhost:7135" // Esse é o localhost da minha api, talvez mude quando vocês todarem


		para rodar o backEnd 
			ir até a pasta ControlarApp\Controlar\Front\
				executar os seguintes comandos:
					- npm run dev
					depois copia a infromação do localhost que é apresentada no terminal: http://localhost:5173/  e cola ela no navegador. 

