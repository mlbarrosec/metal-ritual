import AlbumCard from "../components/AlbumCard";

export default {
    translations: {
        initialScreen: {
            message: "Todo Dia - Um Álbum - Seu Veredito"
        },
        authScreens: {
            login: {
                title: "Login",
                emailPlaceholder: "Digite seu e-mail",
                passwordPlaceholder: "Digite sua senha",
                signInButtonText: "Let´s Go",
                forgotPasswordLinkText: "Esqueci minha senha!",
                signUpLinkText: "Criar uma conta!",
                googleSignInButtonText: "Entrar com Google"
            },
            register: {
                title: "Cadastro",
                namePlaceholder: "Digite seu nome",
                emailPlaceholder: "Digite seu e-mail",
                passwordPlaceholder: "Digite sua senha",
                confirmPasswordPlaceholder: "Confirme sua senha",
                signUpButtonText: "Cadastrar",
                signUpLinkText: "Já possui uma conta? Faça login"
            }
        },
        errorMessages: {
            invalidEmail: "E-mail inválido!",
            loginFailed: "Falha ao fazer login!",
            registerFailed: "Falha ao cadastrar usuário!",
            passwordMismatch: "As senhas não coincidem!",
            passwordInvalid: "Senha inválida!",
            emailInvalid: "E-mail inválido!",
            failedToFetchAlbum: "Falha ao buscar o álbum do dia!",
            errorText: "Erro",
            errorOpenLinkMessage: "Não foi possivel abrir a página"
        },
        instructions: {
            invalidEmail: "Por favor, insira um e-mail válido.",
            loginFailed: "Verifique seu e-mail e senha.",
            passwordMismatch: "Por favor, verifique sua senha.",
            passwordInvalid: "A senha deve ter no mínimo 6 caracteres.",
            emailInvalid: "Por favor, insira um e-mail válido.",
            failedToFetchAlbum: "Tente novamente mais tarde."
        },
        navigation: {
            greetingText: "Bem-vindo",
            exitButtonText: "Sair",
            removeAccountButtonText: "Remover Conta",
            albumOfTheDayText: "Álbum do Dia",
            suportText: "Apoie o Projeto",
            tabNames: {
                album: "Álbum",
                rituals: "Rituais",
                genres: "Gêneros"
            }
        },
        homeScreen: {
            homeTitle: "Metal Ritual",
            mainMessage: "Desacelere!",
            subMessage: "Deixe o mundo lá fora por alguns minutos e ouça um álbum do começo ao fim como nos velhos tempos.",
            unlockRitualButtonText: "Realizar Ritual",
            unlockAlbumTitle: "Ritual do dia",
            noGenresMessage: "Prepare seu Ritual. Defina suas preferências e descubra os álbums escolhido para você.",
            noGenresButtonText: "Preparar Ritual",
            noNameMessage: "Nome não disponível",
            noArtistMessage: "Artista não disponível",
            noReleaseDateMessage: "Data de lançamento não disponível",
            unlockingMessage: "Desbloqueando...",
            releaseDataText: "Data de lançamento:",
            listenToText: "Ouça no",
            ratingSystemTitle: "Como foi o ritual?",
            shareButtonText: "Compartilhar",
            shareRitualButtonText: "Compartilhar Ritual"
        },
        ritualsScreen: {   
            pageTitle: "Meus Rituais",         
            totalRitualsText: "Rituais Realizados",
            averageRatingText: "Média de Avaliações",
            searchPlaceholder: "Buscar rituais",
            filterButtonText: "Filtrar",
            filterModalTitle: "Filtrar por Gênero",
            applyFilterButtonText: "Aplicar Filtro",
            recentButtonText: "Recentes",
            oldestButtonText: "Antigos",
            bestButtonText: "Melhores",
            lowestButtonText: "Piores",
            albumCardModalTitle: "O que você deseja fazer com esse Ritual?",
            noAlbumNameMessage: "Nome do álbum desconhecido",
            noArtistNameMessage: "Nome do artista desconhecido",
            noGenreMessage: "Gênero desconhecido",
            noReleaseDateMessage: "Data de lançamento desconhecida",
            shareModalButtonText: "Compartilhar",
            listenToText: "Ouvir no",
            deleteRitualButtonText: "Excluir Ritual"
        },
        myGenresScreen: {
            pageTitle: "Meus Gêneros",
            pageSubtitle: "Minhas Preferências",
            pickGenreTitle: "Escolha seus gêneros favoritos",
            pickGenreSubtitle: "Você pode escolher até cinco gêneros de metal.",
            albumTypeTitle: "Escolha seu tipo de Álbum",
            albumTypeSubtitle: "Essa escolha vai influenciar as recomendações de álbuns de metal que você receberá.",
            albumTypeQuestion: "Você prefere?",
        },
        suportScreen: {
            pageTitle: "Apoie",
            supportTitle: "Apoie o projeto",
            supportDescription: "O Metal Ritual é 100% gratuito, sem anúncios e sempre será! No entanto, manter o aplicativo no ar exige custos reais constantes, como hospedagem de servidores, banco de dados e infraestrutura. Se você quiser apoiar o projeto e nos ajudar a cobrir essas despesas, considere fazer uma doação. Sua contribuição é fundamental para manter o app funcionando e garantir novas melhorias para todos.",
            donateButtonText: "Doar",
            thanksDonateMessage: "Muito obrigado por manter o Ritual vivo!",
            buyMeACoffeeButtonText: "Buy me a beer"
        },
        notifications: {
            notificationName: 'Seu ritual diário',
            notificationTitle: 'Hora do Ritual! 🤘',
            notificationMessage: 'O álbum do dia já está disponivel. venha conferir!'            
        }
    }
}