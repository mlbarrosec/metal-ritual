Link para o Figma
https://www.figma.com/design/PeFBnENMVMd7bp2Pv0JXBv/Tela-Inicial?node-id=3-698&t=XxMkXASQBYG0Xa3U-0

Essa aplicativo consiste em recomendações diarias de albuns de metal, a ideia é que todo dia seja sugerido um album de acordo com os estilos selecionados pelo usuário. após ouvir esse album o user vai poder dar uma nota e compartilhar.

Features:
 - Utilização de ia nas sugestoes de album
 - Links para spotify ou outros com album
 - Banco de dados com os albuns ouvidos e as notas dadas 
 - Integração com redes sociais para compartilhamento

Instalações realizadas

 -- Navegação --
https://reactnavigation.org/docs/getting-started/

npm install @react-navigation/native
npx expo install @react-navigation/native

 - comando adicional expo:
npx expo install react-native-screens react-native-safe-area-context

 - Stack navigation
npm install @react-navigation/native-stack
npx expo install @react-navigation/native-stack


https://reactnavigation.org/docs/drawer-navigator

npm install @react-navigation/drawer
npx expo install @react-navigation/drawer

 - Para gestos
npx expo install react-native-gesture-handler react-native-reanimated react-native-worklets

_____________________________________________________________________

 -- Styled Components (para estilização) --

 - npm install styled-components
 - npx expo install styled-components

_____________________________________________________________________

Firebase

Firebase é uma plataforma do Google que fornece serviços backend prontos para aplicativos — banco de dados (Realtime/Firestore), autenticação, armazenamento, funções em nuvem e hosting — facilitando o desenvolvimento e a escalabilidade de apps.

 - https://docs.expo.dev/guides/using-firebase/
 
 - npm install firebase
 - npx expo install firebase

_____________________________________________________________________

Async Storage

AsyncStorage é uma solução de armazenamento local, assíncrona, baseada em pares chave-valor para apps React Native/Expo. Serve para salvar dados pequenos e persistentes no dispositivo (por exemplo: tokens, preferências do usuário e caches). A API é baseada em Promises e inclui métodos como setItem, getItem, removeItem e clear.

Como funciona (resumo):
- Você grava um valor com setItem(chave, valor) e lê com getItem(chave).
- As operações são assíncronas — use async/await ou .then() para tratá-las.
- Não é indicada para grandes volumes de dados ou informações sensíveis (para isso use SecureStore/Keychain).

Exemplo rápido:
await AsyncStorage.setItem('@userToken', token);
const token = await AsyncStorage.getItem('@userToken');

Para mais detalhes e instalação, ver a documentação do React Native/Expo sobre AsyncStorage ou alternativas mantidas pela comunidade.

- https://docs.expo.dev/versions/latest/sdk/async-storage/

- npx expo install @react-native-async-storage/async-storage
- npm install @react-native-async-storage/async-storage


_____________________________________________________________________

Axios

Axios é uma biblioteca JavaScript baseada em Promises para fazer requisições HTTP (GET, POST, PUT, DELETE, etc.) tanto em navegadores quanto em Node.js. Ele simplifica a comunicação entre o cliente (app React Native) e o servidor (APIs), oferecendo uma interface limpa e intuítiva.

Como funciona (resumo):
- Você faz uma requisição com axios.get(url), axios.post(url, dados), etc.
- As operações retornam Promises, então use async/await ou .then() para lidar com as respostas.
- Suporta interceptadores para modificar requisições/respostas globalmente.
- Trata automaticamente transformação de dados JSON e erros HTTP.
- Permite configurar headers, timeouts, autenticação e outras opções.

Exemplo rápido:
const response = await axios.get('https://api.example.com/albums');
const data = response.data;

Ou com POST:
await axios.post('https://api.example.com/albums', { title: 'Album Name' });

Instalação:

- npm install axios
- npx expo install axios

_____________________________________________________________________

Enviando aplicação para o expo browser

    - npm install --global eas-cli
    - eas init --id f1e826ca-e085-45d6-82f3-4f56399d0eae


_____________________________________________________________________

Icones

 - @expo/vector-icons

_____________________________________________________________________

Linear gradient

A biblioteca expo-linear-gradient permite criar gradientes lineares (transições suaves entre cores) em componentes React Native. É útil para backgrounds, botões e outros elementos visuais com efeitos de cor progressivos.

Como funciona (resumo):
- Você envolve um componente com <LinearGradient> e define cores inicial e final.
- Pode controlar a direção do gradiente com a prop colors (array de cores).
- Aceita props como start, end, locations para customizar o gradiente.
- As cores transitam suavemente de uma para outra.

Exemplo rápido:
import { LinearGradient } from 'expo-linear-gradient';

<LinearGradient colors={['#ff0000', '#ffff00']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
  <Text>Texto com gradiente</Text>
</LinearGradient>

Instalação:

npx expo install expo-linear-gradient

_____________________________________________________________________

react-native-view-shot
 - Esse biblioteca transforma a tela em imagem
 npx expo install react-native-view-shot

Para Compartilhamento expo Sharing

 Doc: https://docs.expo.dev/versions/latest/sdk/sharing/
  - npx expo install expo-sharing

- React Native Share ( permite compartilhamento com instagram )
  npx expo install react-native-share

  https://react-native-share.github.io/react-native-share/docs/share-single#share-instagram-stories


_______________________________________________________________________

Login Com google:
- react-native-google-signin
  - Permite login com conta Google no React Native
  - npx expo install @react-native-google-signin/google-signin

  npx expo install @react-native-google-signin/google-signin

 rodar no modo dev
 npx expo start --dev-client

 Comando para pegar as chaves SH1, Na pasta Android:

  .\gradlew signingReport

react-native-safe-area-context
  - Garante que a aplicação fique dentro da area segura no celular
  
_____________________________________________________________________

Splash Screen


expo-splash-screen
  - A splash screen é a tela exibida enquanto o aplicativo é iniciado e seus recursos são carregados, oferecendo uma transição visual antes da primeira tela.
  - A biblioteca expo-splash-screen permite configurar e personalizar essa tela no Expo/React Native, controlar sua exibição e ocultá-la quando o aplicativo estiver pronto.
  - npx expo install expo-splash-screen
_____________________________________________________________________

Fonts
 Expo font
 
  - Permite adicionar e carregar fontes personalizadas no aplicativo Expo/React Native.
  - npx expo install expo-font
_____________________________________________________________________


Localização de idioma
  Expo Localization

  Biblioteca da Expo para acessar o idioma e a região do dispositivo, permitindo adaptar textos, datas e formatação da aplicação conforme a localização do usuário.
  - npx expo install expo-localization

  
  - **i18next:** biblioteca de internacionalização responsável por gerenciar traduções, idiomas e recursos de texto da aplicação, permitindo alternar o idioma e organizar as mensagens traduzidas.
  - **react-i18next:** integração do i18next com React e React Native, disponibilizando hooks e componentes para utilizar as traduções diretamente nas telas e nos componentes.
  
  - npm install i18next react-i18next
_____________________________________________________________________

Expo Notification

A biblioteca expo-notifications permite enviar avisos push para o usuário, como mensagens de atualização, lembretes e eventos do aplicativo. Ela também oferece suporte para notificações locais, exibição de notificações noforeground, autenticação de tokens do dispositivo e integração com serviços como Firebase Cloud Messaging.

  npx expo install expo-notifications

  - Para trabalhar com token do dispositivo e recursos de identificação do aparelho, instale também:
    npx expo install expo-device

Nota: em projetos com o Expo, as configurações de permissão e plataformas são normalmente geradas automaticamente pelo pacote expo-notifications. Para produção, configure um provedor de push, como Firebase Cloud Messaging, e envie a mensagem usando o token registrado do dispositivo.

_____________________________________________________________________

Cores Projeto:
- Primária: #E53935
- Secundária: #3A3A3A
- Fundo Cards: rgba(18, 14, 21, 0.8)
- Stroke: rgba(198, 40, 40, 0.2)
- Texto: #e6e6e6

- Botões background: #C62828;
- Texto dos botões: #ffffff;
- Texto cinza: #94A3B8;
_____________________________________________________________________

 Estrutura do projeto:

 Metal Ritual
│
├── Frontend React
│
└── Backend Node.js
    │
    ├── /api/ritual/:genre
    │       │
    │       ├── Groq
    │       │    └── Escolhe artista + álbum
    │       │
    │       └── Spotify
    │            └── Busca álbum
    │                 ├── capa
    │                 ├── URL
    │                 ├── artista
    │                 └── data
    │
    ├── controllers/
    ├── services/
    ├── routes/
    └── config/

- Comandos para fazer novo Build para PRD

  - Atualizar versões no app.json
  - eas build --platform android --profile production

_____________________________________________________________________

Links doações:

 BRL: https://www.paypal.com/donate/?business=6KN5GGJHU7BN2&no_recurring=0&item_name=Apoie+o+projeto%21+Toda+contribui%C3%A7%C3%A3o+paga+os+servidores+e+mant%C3%A9m+o+app+sem+an%C3%BAncios.+Muito+obrigado+pelo+apoio%21+%F0%9F%A4%98&currency_code=BRL

USD: https://www.paypal.com/donate/?business=6KN5GGJHU7BN2&no_recurring=0&item_name=Support+the+project%21+Every+contribution+pays+for+the+servers+and+keeps+the+app+ad-free.+Thanks+a+lot+for+the+support%21+%F0%9F%A4%98&currency_code=USD
_____________________________________________________________________

Buy me a coffee 

 Platform to receive donations

Buy Me a Coffee é uma plataforma de apoio financeiro para criadores, artistas e projetos independentes. Ela permite que pessoas façam doações pontuais para ajudar no desenvolvimento, manutenção e custos operacionais do projeto. No caso deste app, o objetivo é receber apoio da comunidade para manter os servidores, reduzir custos e continuar o desenvolvimento sem depender de anúncios.

  - Link : https://www.buymeacoffee.com/mlbarrosec

  - Code Stripe: Recovery: vysm-tyrd-bsog-kbpv-cqmw

______________________________________________________________________


Versões, melhorias e atualizações

Melhorias Versão 1.0.1
 - Melhorias no cadastro, validação de senha
 - melhoria de retry em falhas da api do spotify
 - reset de senha
 - Melhorias no prompt de ia
 - Validação de email cadastro e login

 Melhoria Varsão 1.0.2
 - Correção do problema de salvamento de albuns duplicados
 - Ajustes na interface do usuário para melhor experiência visual
 - Bottom Menu personalizado com ícone central destacado
 - Modais para compartilhamento e links na lista de albums
 - Exclusão de álbuns da lista
 - Adicão de youtube music

 Melhoria Versão 1.0.3
 - Ajustes e melhorias no menu inferior

Melhorias Versão 1.0.4
- Login com Google
- Adição da foto do usuário no menu lateral
- Exclusão de conta pelo menu lateral
- Adição de novos gêneros musicais no cadastro

Melhorias Versão 1.0.8
 - Login com Google funcional

Melhorias Versão 1.0.9
 - Ajustes no splash screen

Melhorias Versão 1.1.0
- Novo layout
- Melhorias na interface do usuário
- Ajustes Bugs encontrados
- Nova splash screen

Melhorias Versão 1.1.1
- Recompilação de versão

Melhorias Versão 1.1.2
- Localização de Linguagem ( Inglês e Portugues)
- Página para doação paypal

Melhorias Versão 1.1.3
- Botao buy a beer para doação
- Ajuste de bugs
- Correção de texto na página de doação 

Melhorias Versão 1.1.4
- Sistema de notificações

Versão 1.1.5
- Versão de lançamento para produção