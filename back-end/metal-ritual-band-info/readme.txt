Esta aplicação Node.js utiliza a API do Gemini para gerar sugestões de álbuns.

## Camadas da aplicação

Organizar o projeto em camadas separa responsabilidades, facilita os testes e evita
que regras de negócio dependam diretamente do Express ou do Gemini. Um fluxo típico
é:

`rota -> controlador -> caso de uso/serviço -> repositório ou cliente externo`

### 1. Rotas

As rotas definem os endpoints HTTP, o método (`GET`, `POST` etc.) e os middlewares
de entrada. Elas não devem conter regras de negócio. Nesta aplicação, uma rota de
geração de álbuns chama o controlador correspondente:

```js
router.post('/albums/generate', albumController.generate);
```

É nesta camada que a requisição entra e que o controlador é chamado.

### 2. Controladores

O controlador recebe `req` e `res`, valida os dados básicos, chama o caso de uso e
converte o resultado em uma resposta HTTP. Ele não deve conhecer detalhes de como
o Gemini funciona:

```js
async function generate(req, res, next) {
	try {
		const result = await generateAlbums.execute(req.body);
		res.status(200).json(result);
	} catch (error) {
		next(error);
	}
}
```

O controlador é chamado pela rota.

### 3. Casos de uso ou serviços

Esta camada contém o fluxo da aplicação e as regras de negócio. O caso de uso
recebe dados já interpretados, monta o pedido para gerar os álbuns, aplica regras
como quantidade e gênero musical e chama um cliente externo. Ele é chamado pelo
controlador e não deve depender de `req` ou `res`.

```js
class GenerateAlbums {
	constructor(geminiClient) {
		this.geminiClient = geminiClient;
	}

	async execute(input) {
		// Validar regras e montar o prompt neste ponto.
		return this.geminiClient.generateAlbums(input);
	}
}
```

### 4. Clientes de infraestrutura

Clientes encapsulam integrações externas, como a API do Gemini. Eles cuidam de
autenticação, requisições HTTP, conversão da resposta e tratamento de erros da
integração. São chamados pelos casos de uso, nunca diretamente pelas rotas.

A chave deve ser lida de uma variável de ambiente, por exemplo
`GEMINI_API_KEY`, e nunca enviada ao cliente ou versionada no repositório.

### 5. Repositórios

Se a aplicação persistir álbuns, o repositório concentra o acesso ao banco de
dados. Métodos como `save(album)` e `findById(id)` são chamados pelos casos de uso.
Assim, a regra de negócio não depende do SQL ou do driver escolhido.

### 6. Middlewares e tratamento de erros

Middlewares executam tarefas transversais, como autenticação, validação,
`express.json()` e registro de requisições. O middleware de erro deve ser
registrado por último e transformar exceções em respostas consistentes. Rotas e
controladores encaminham falhas com `next(error)`.

### Ordem de chamada

1. O cliente envia uma requisição para a rota.
2. Os middlewares validam e preparam a requisição.
3. A rota chama o controlador.
4. O controlador chama o caso de uso.
5. O caso de uso chama o cliente do Gemini e, se necessário, um repositório.
6. O resultado volta ao controlador, que responde ao cliente.

Documentação da chave da API do Gemini:

- https://ai.google.dev/gemini-api/docs/api-key

 