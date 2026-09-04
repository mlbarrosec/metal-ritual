Dependencias

 - dotenv
 - express
 - nodemon

Para que serve e como instalar

    - dotenv
	 - Serve para carregar variáveis de ambiente de um arquivo .env (ex.: chaves de API, porta, segredos).
	 - Instalação:
		 npm install dotenv

    - express
	 - Serve para criar o servidor HTTP e rotas da API de forma simples.
	 - Instalação:
		 npm install express

    - nodemon
	 - Serve para reiniciar automaticamente o servidor ao salvar alterações no código durante o desenvolvimento.
	 - Instalação (como dependência de desenvolvimento):
		 npm install -D nodemon


- Hopedagem do serviço

	https://railway.com/

	A aplicação está hospedada no endereço
	https://metal-ritual-production.up.railway.app/api/search/albums?q=iron%20maiden

Quando você faz o deploy direto pelo painel do Railway (conectado ao GitHub), o sistema depende de gatilhos automáticos. Se ele parou de atualizar, o vínculo entre as duas plataformas travou.Como Resolver a Falha de AtualizaçãoForce o último commit: 

 - Pressione Ctrl + K (ou Cmd + K no Mac) dentro do painel do Railway e digite "Deploy Latest Commit".

 - Limpe o cache de Build: Vá em Settings do seu serviço, procure por Build e desative temporariamente o cache para a próxima compilação.
 
  - Verifique o Branch Alvo: Acesse Settings > Service e confirme se o branch configurado (ex: main) é o mesmo onde você submeteu o código.Reconecte o GitHub: Se o Railway parou de detectar seus commits novos, remova o vínculo do repositório em Settings e reconecte-o.

Serviço de busca de album no youtube music

 - https://ytmusicapi.readthedocs.io/

O serviço de busca no YouTube Music utiliza a biblioteca `ytmusicapi` para consultar artistas, álbuns e músicas disponíveis na plataforma. Ele pode ser usado para localizar um álbum pelo nome ou artista e retornar informações como título, capa, descrição e faixas.

Para utilizar a biblioteca, instale a dependência com:

	pip install ytmusicapi

Consulte a documentação oficial para configurar a autenticação e realizar buscas:

	https://ytmusicapi.readthedocs.io/

 
	