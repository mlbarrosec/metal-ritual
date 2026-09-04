Para enviar uma **atualização** do seu aplicativo para o Google Play (uma nova versão), o processo é bem mais rápido do que a primeira vez. 

O passo mais importante aqui é **avisar ao Google que essa é uma versão mais nova**, e fazemos isso mudando os números de versão no código.

Aqui está o passo a passo exato:

### Passo 1: Atualizar os números da versão no `app.json`

O Google Play usa um número interno para saber se o arquivo que você está enviando é mais recente que o anterior.

1. Abra o arquivo `app.json` (ou `app.config.js`) no seu projeto.
2. Você precisará alterar duas coisas: o `version` e, **principalmente**, o `versionCode` dentro da sessão `android`.

Exemplo: Se a sua versão anterior estava assim:

"version": "1.0.0",
"android": {
  "versionCode": 1
}


Mude para:

"version": "1.0.1", 
"android": {
  "versionCode": 2
}


* **`versionCode`**: **É OBRIGATÓRIO AUMENTAR ESSE NÚMERO.** Ele tem que ser sempre um número inteiro (1, 2, 3, 4, 5...). Se você enviar um `.aab` com o mesmo `versionCode` que já está na loja, o Google vai dar erro e recusar o arquivo na hora.
* **`version`**: É o texto que o usuário vê na loja (ex: "Versão 1.0.1"). Você pode colocar o que fizer sentido para você (1.0.1, 1.1.0, 2.0.0).

Salva o arquivo `app.json`.

### Passo 2: Gerar o novo arquivo de produção (Build)

Agora que o código da versão está atualizado, vamos compilar.

1. Abra o terminal na pasta do seu projeto.
2. Rode o comando do EAS para gerar a versão de produção do Android:
   
   eas build --platform android --profile production
   
3. Aguarde o processo terminar. Como você já fez isso na primeira vez, o Expo vai usar automaticamente a mesma "Keystore" (assinatura de segurança) que ele salvou.
4. Quando terminar, clique no link fornecido no terminal para abrir o site do Expo e **baixe o novo arquivo `.aab`** para o seu computador.

### Passo 3: Enviar para o Google Play Console

Agora vamos colocar esse arquivo novo na loja:

1. Acesse o [Google Play Console](https://play.google.com/console) e selecione o seu aplicativo.
2. No menu do lado esquerdo, role para baixo até a seção **Lançar (Release)** e clique em **Produção**.
3. No canto superior direito, clique no botão azul **Criar nova versão**.
4. Na tela que abrir, na seção "App Bundles", clique em **Fazer upload** e selecione o novo arquivo `.aab` que você acabou de baixar do Expo.
5. Aguarde o upload. Se o `versionCode` estiver correto, ele vai carregar com sucesso.

### Passo 4: Notas de Lançamento e Publicação

1. Logo abaixo do upload, na seção **Notas de lançamento (Release notes)**, escreva o que mudou nessa nova versão (ex: *"Correção de bugs e melhoria na tela de login."*). É isso que os usuários vão ver na sessão "O que há de novo" na Play Store.
2. Clique no botão **Avançar** (ou Salvar) no canto inferior direito.
3. Se houver algum aviso (amarelo), não se preocupe, são apenas alertas. Se houver erro (vermelho), você precisará ler para corrigir.
4. Se estiver tudo ok, clique no botão **Salvar e Publicar** (ou **Iniciar lançamento na versão de Produção**).

**Pronto!** 
Sua atualização foi enviada. Agora o Google fará uma nova revisão. Atualizações costumam ser aprovadas muito mais rápido que a primeira publicação (geralmente levam de algumas horas até no máximo 2 dias). Quando aprovada, os usuários que já têm o app instalado receberão a atualização automaticamente via Play Store!