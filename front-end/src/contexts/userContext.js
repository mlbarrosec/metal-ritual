import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

// Implentar a verificação de album diariamente, e atualizar o album do dia, e também funções para atualizar essas informações, caso necessário.


function UserProvider({ children }) {

    const [albumOfTheDay, setAlbumOfTheDay] = useState(null);

    return (
        <UserContext.Provider value={{ albumOfTheDay, setAlbumOfTheDay }}>
            {children}
        </UserContext.Provider>
    );
}

export default UserProvider;

// Esse contexto é responsável por fornecer informações do usuário para os componentes filhos. Atualmente, ele não possui estado ou funções, mas pode ser expandido no futuro para incluir dados do usuário e métodos relacionados.

// Aqui estara a informação do usuário, como nome, email, preferências, etc. E também funções para atualizar essas informações, caso necessário.
// e o album ativo do usuário, que pode ser atualizado diariamente, e também funções para atualizar essas informações, caso necessário.