Sobre o Projeto — Metal Ritual

O Metal Ritual é uma aplicação mobile desenvolvida com o objetivo de criar uma experiência diária de descoberta, escuta e avaliação de álbuns de metal. A proposta é permitir que o usuário defina suas preferências musicais e, a partir delas, receba diariamente uma nova recomendação para descobrir e avaliar.

A aplicação foi desenvolvida utilizando React Native, Node.js, Inteligência Artificial, Groq, Spotify API, Firebase e Railway, com uma arquitetura baseada na separação de responsabilidades entre o front-end, microsserviços e serviços externos.

Front-end — React Native

A camada de apresentação da aplicação foi desenvolvida utilizando React Native. É através dela que o usuário realiza toda a interação com o Metal Ritual.

Durante a utilização do aplicativo, o usuário pode selecionar até cinco gêneros de metal de sua preferência. Esses gêneros são utilizados como base para determinar quais estilos musicais serão considerados nas recomendações diárias.

A cada dia, um dos gêneros selecionados pelo usuário é sorteado. Esse gênero é então enviado para o microsserviço responsável pela geração da recomendação com Inteligência Artificial.

Além da tela principal, o front-end possui uma página dedicada ao histórico de álbuns avaliados, onde o usuário pode consultar os álbuns que já descobriu através da aplicação. Nessa página são apresentadas informações como:

Nome do álbum;
Artista;
Data de lançamento;
Capa do álbum;
Gênero;
Nota atribuída pelo usuário.

Dessa forma, o usuário consegue manter um histórico das suas descobertas e avaliações realizadas dentro do Metal Ritual.

Microsserviço de Inteligência Artificial — Node.js + Groq

O primeiro microsserviço foi desenvolvido utilizando Node.js e é responsável pela geração da recomendação musical.

O serviço recebe como entrada o gênero de metal sorteado para aquele dia. Essa informação é utilizada em uma requisição para a plataforma Groq, que disponibiliza os modelos de Inteligência Artificial utilizados pelo projeto.

A IA utiliza o gênero recebido como contexto para gerar uma sugestão contendo um artista e um álbum relacionado ao estilo musical selecionado.

O objetivo dessa abordagem é tornar a recomendação dinâmica, permitindo que diferentes artistas e álbuns sejam sugeridos de acordo com o gênero escolhido para aquele dia.

Microsserviço de integração com o Spotify — Node.js

Depois que o microsserviço de IA retorna o artista e o álbum, essas informações são encaminhadas para um segundo microsserviço desenvolvido em Node.js.

Esse serviço é responsável pela integração com a API do Spotify. Ele utiliza o nome do artista e do álbum para realizar uma busca e localizar o conteúdo correspondente na plataforma.

A partir do resultado da busca, o microsserviço obtém as informações necessárias para o aplicativo, como:

Nome do álbum;
Artista;
Capa;
Data de lançamento;
Gênero;
Link para o Spotify.

Essa separação permite que o serviço de Inteligência Artificial tenha como responsabilidade apenas a geração da recomendação, enquanto o segundo microsserviço fica responsável pela comunicação com o Spotify e pela obtenção dos dados reais do álbum.

Firebase — Autenticação e banco de dados

O Firebase é utilizado para os recursos relacionados aos usuários e à persistência dos dados.

A autenticação é realizada através do Firebase Authentication, permitindo que cada usuário possua sua própria conta e seus dados sejam associados individualmente.

O banco de dados é utilizado para armazenar informações relacionadas às preferências e à interação do usuário com a aplicação, principalmente os álbuns avaliados e suas respectivas notas.

Dessa forma, quando o usuário acessa a página de álbuns avaliados, o React Native consulta os dados armazenados no Firebase e apresenta seu histórico de avaliações.

Infraestrutura — Railway

Os dois microsserviços desenvolvidos em Node.js estão hospedados no Railway e disponibilizam suas funcionalidades através de APIs.

A utilização de microsserviços permite manter as responsabilidades separadas e facilita futuras alterações na aplicação. Por exemplo, a lógica de geração das recomendações pode ser modificada independentemente da integração com o Spotify.

Fluxo da aplicação

O funcionamento principal do Metal Ritual pode ser resumido em algumas etapas:

O usuário seleciona até cinco gêneros de metal.
Diariamente, a aplicação sorteia um dos gêneros selecionados.
O gênero sorteado é enviado para o microsserviço Node.js de Inteligência Artificial.
O microsserviço utiliza o Groq para gerar um artista e um álbum relacionados ao gênero.
O artista e o álbum são enviados para o segundo microsserviço Node.js.
O segundo serviço realiza uma busca na API do Spotify.
As informações encontradas são retornadas para o React Native.
O usuário pode acessar o álbum no Spotify e ouvir suas músicas.
Após ouvir o álbum, o usuário pode atribuir uma nota de 1 a 5.
A avaliação é armazenada no Firebase.
Posteriormente, o usuário pode acessar a página de álbuns avaliados e visualizar seu histórico de descobertas, incluindo as informações de cada álbum e as notas atribuídas.

Essa arquitetura cria um fluxo completo entre preferências do usuário, Inteligência Artificial, microsserviços, integração com uma plataforma externa e persistência de dados, permitindo que o Metal Ritual funcione como uma experiência personalizada de descoberta musical.

Arquitetura resumida
┌─────────────────────────────────────────────────────────────┐
│                         USUÁRIO                             │
│                                                             │
│              Escolhe até 5 gêneros de metal                 │
└─────────────────────────────┬───────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     REACT NATIVE                            │
│                       FRONT-END                             │
│                                                             │
│  • Preferências                                             │
│  • Álbum do dia                                             │
│  • Avaliação (1 a 5)                                       │
│  • Histórico de álbuns avaliados                           │
└───────────────┬─────────────────────────────┬───────────────┘
                │                             │
                │ Gênero sorteado             │ Autenticação /
                │                             │ avaliações
                ▼                             ▼
┌───────────────────────────┐       ┌─────────────────────────┐
│     MICROSSERVIÇO 1       │       │        FIREBASE         │
│                           │       │                         │
│          Node.js          │       │ • Authentication        │
│                           │       │ • Banco de dados        │
│  Geração da recomendação │       │ • Avaliações            │
└─────────────┬─────────────┘       └─────────────────────────┘
              │
              ▼
┌───────────────────────────┐
│           GROQ            │
│                           │
│   Inteligência Artificial │
│                           │
│  Retorna:                 │
│  • Artista                │
│  • Álbum                  │
└─────────────┬─────────────┘
              │
              │ Artista + Álbum
              ▼
┌───────────────────────────┐
│     MICROSSERVIÇO 2       │
│                           │
│          Node.js          │
│                           │
│   Integração com Spotify  │
└─────────────┬─────────────┘
              │
              ▼
┌───────────────────────────┐
│       SPOTIFY API         │
│                           │
│   Busca o álbum e obtém:  │
│   • Artista               │
│   • Álbum                 │
│   • Capa                  │
│   • Data de lançamento    │
│   • Link para Spotify     │
└─────────────┬─────────────┘
              │
              │ Dados do álbum
              ▼
┌───────────────────────────┐
│       REACT NATIVE        │
│                           │
│       ÁLBUM DO DIA        │
│                           │
│   Ouvir → Avaliar 1–5     │
└─────────────┬─────────────┘
              │
              │ Nota + dados
              ▼
┌───────────────────────────┐
│         FIREBASE          │
│                           │
│     Histórico de          │
│       avaliações          │
└─────────────┬─────────────┘
              │
              │ Consulta
              ▼
┌───────────────────────────┐
│       REACT NATIVE        │
│                           │
│   ÁLBUNS AVALIADOS        │
│                           │
│   Álbum • Artista         │
│   Capa • Data • Gênero    │
│   Nota do usuário         │
└───────────────────────────┘


              INFRAESTRUTURA
                   
        ┌───────────────────────┐
        │        RAILWAY        │
        │                       │
        │  Microsserviço 1      │
        │  Microsserviço 2      │
        │                       │
        │       Node.js         │
        └───────────────────────┘

O Metal Ritual, portanto, combina uma aplicação mobile em React Native com uma arquitetura de back-end baseada em microsserviços Node.js, Inteligência Artificial e integrações externas, enquanto o Firebase fornece a camada de autenticação e persistência necessária para personalizar a experiência de cada usuário.
