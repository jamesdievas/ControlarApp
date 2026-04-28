# Controlar
Controle seus gastos residenciais em um só lugar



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
