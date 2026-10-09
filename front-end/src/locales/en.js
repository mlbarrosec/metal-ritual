export default {
    translations: {
        initialScreen: {
            message: "Every Day - One Album - Your Verdict"
        },
        authScreens: {
            login: {
                title: "Login",
                emailPlaceholder: "Enter your email",
                passwordPlaceholder: "Enter your password",
                signInButtonText: "Let´s Go",
                forgotPasswordLinkText: "Forgot your password?",
                signUpLinkText: "Create an account",
                googleSignInButtonText: "Sign in with Google"
            },
            register: {
                title: "Register",
                namePlaceholder: "Enter your name",
                emailPlaceholder: "Enter your email",
                passwordPlaceholder: "Enter your password",
                confirmPasswordPlaceholder: "Confirm your password",
                signUpButtonText: "Sign Up",
                signUpLinkText: "Already have an account? Log in"
            }
        },
        errorMessages: {
            invalidEmail: "Invalid e-mail!",
            loginFailed: "Failed to log in!",
            registerFailed: "Failed to register user!",
            passwordMismatch: "Passwords do not match!",
            passwordInvalid: "Invalid password!",
            emailInvalid: "Invalid e-mail!",
            failedToFetchAlbum: "Failed to fetch the album of the day!",
            errorText: "Error",
            errorOpenLinkMessage: "The page could not be opened"
        },
        instructions: {
            invalidEmail: "Please enter a valid e-mail.",
            loginFailed: "Please check your e-mail and password.",
            registerFailed: "Please check your information and try again.",
            passwordMismatch: "Please ensure your passwords match.",
            passwordInvalid: "Please enter a valid password (minimum 6 characters).",
            emailInvalid: "Please enter a valid e-mail.",
            failedToFetchAlbum: "Please try again later."
        },
        navigation: {
            greetingText: "Welcome",
            exitButtonText: "Exit",
            removeAccountButtonText: "Remove Account",
            albumOfTheDayText: "Album of the Day",
            suportText: "Support the Project",
            tabNames: {
                album: "Album",
                rituals: "Rituals",
                genres: "Genres"
            }
        },
        homeScreen: {
            homeTitle: "Metal Ritual",
            mainMessage: "Slow Down!",
            subMessage: "Leave the world outside for a few minutes and listen to an album from start to finish like in the old days.",
            unlockRitualButtonText: "Realize Ritual",
            unlockAlbumTitle: "Ritual of the day",
            noGenresMessage: "Prepare your Ritual. Set your preferences and discover the album chosen for you.",
            noGenresButtonText: "Prepare Ritual",
            noNameMessage: "Name not available",
            noArtistMessage: "Artist not available",
            noReleaseDateMessage: "Release date not available",
            unlockingMessage: "Unlocking...",
            releaseDataText: "Release Date: ",
            listenToText: "Listen on",
            ratingSystemTitle: "How was the ritual?",
            shareButtonText: "Share",            
            shareRitualButtonText: "Share Ritual"
        },
        ritualsScreen: {   
            pageTitle: "My Rituals",         
            totalRitualsText: "Rituals Realized",
            averageRatingText: "Average Rating",
            searchPlaceholder: "Search rituals",
            filterButtonText: "Filter",
            filterModalTitle: "Filter by Genre",
            applyFilterButtonText: "Apply Filter",
            recentButtonText: "Recent",
            oldestButtonText: "Oldest",
            bestButtonText: "Best",
            lowestButtonText: "Lowest",
            albumCardModalTitle: "What would you like to do with this Ritual?",
            noAlbumNameMessage: "Unknown album name",
            noArtistNameMessage: "Unknown artist name",
            noGenreMessage: "Unknown genre",
            noReleaseDateMessage: "Unknown release date",
            shareModalButtonText: "Share",
            listenToText: "Listen on",
            deleteRitualButtonText: "Delete Ritual"
        },
        myGenresScreen: {
            pageTitle: "My Genres",
            pageSubtitle: "My Preferences",
            pickGenreTitle: "Choose Your Favorite Genres",
            pickGenreSubtitle: "You can select up to five metal genres.",
            albumTypeTitle: "Choose Your Album Type",
            albumTypeSubtitle: "This choice will influence the metal album recommendations you will receive.",
            albumTypeQuestion: "Do You Prefer?",
        },
        suportScreen: {
            pageTitle: "Support",
            supportTitle: "Support the project",
            supportDescription: "Metal Ritual is completely free, has no ads, and always will be! But keeping the app up and running comes with real, ongoing costs like server hosting, databases, and infrastructure. If you want to support the project and help us cover these bills, please consider donating. Your contribution is vital to keep the app alive and bring new features to everyone.",
            donateButtonText: "Donate",            
            thanksDonateMessage: "Thank you for keeping the Ritual alive!",
            buyMeACoffeeButtonText: "Buy me a beer"
        },
        notifications: {
            notificationName: 'Your daily ritual',
            notificationTitle: 'Time for your Ritual! 🤘',
            notificationMessage: 'The album of the day is already available. Come check it out!'            
        }
    }
}