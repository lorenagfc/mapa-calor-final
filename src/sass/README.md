#Pasta SASS
Nessa pasta deve ter contidos todos os arquivos relacionado ao SASS ou SCSS.

A estrutura de pasta deve ser:

	sass
	  ╠═> _variables.scss
	  ╠═> _mixin.scss
	  ╠═> styles.scss
	  ╚═> <nome-arquivo>.sass ou <nome-arquivo>.scss
	  
####Formato dos SASS
- A estrutura dos arquivos SASS e/ou SCSS é composta por:
	- #####variables
		- Contem variaveis que seja destinada para cor, tamanho, fontes entre outros
			- Ex: 
				- Cor de um texto
				- tamanho de uma margem
				- lista de fontes
	- #####mixin
		- Contem funções que possam facilitar a programação
			- Ex: 
				- Importador de fontes
				- Gerador de colunas
	- #####styles
		- Contem as classes utilizadas no componente
