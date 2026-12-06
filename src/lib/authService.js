import { supabase } from "./supabase"

// Tratar erros de autenticação
const normalizeAuthError = (error) => {
    if (
        error.message?.includes("Failed to fetch") ||
        error.message?.includes("NetworkError") ||
        error.message?.includes("ERR_INTERNET_DISCONNECTED")
    ) {
        return "Erro de conexão. Verifique sua internet e tente novamente.";
    }
    if (error.message?.includes("Password should be at least 6 characters.")){
        return "Sua senha deve ter pelo menos 6 caracteres"
    }
    if (error.status === 429) {
        return "Limite de envio de e-mail atingido. Aguarde alguns minutos e tente novamente."
    }

    return "Ocorreu um erro inesperado ao criar sua conta. Tente novamente.";
};

// Registrar usuário
export const signUp = async (email, password) => {
    try {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });

        if (error) {
            return {
                data: null,
                error,
                normalizedError: normalizeAuthError(error),
            };
        }

        return {
            data,
            error: null,
            normalizedError: null,
        };

    } catch (error) {
        return {
            data: null,
            error,
            normalizedError: normalizeAuthError(error),
        };
    }
};

// Login
export const signIn = async (email, password) => {
    let data, error = null;
    
    try {
        const result = await supabase.auth.signInWithPassword({
            email,
            password
        });
        data = result.data
        error = result.error // Erro conhecido só pelo Supabase? Tome.
    } catch (err) {
        error = err; // Erro conhecido pelo try catch, além do supabase? Tome.
        normalizeAuthError(err)
    }
    return { data, error }
}

// Logout
export const logout = async () => {
    await supabase.auth.signOut()
}

// Usuário atual
export const getUser = async () => {
    const { data } = await supabase.auth.getUser()
    return data.user
}

// Profiles
export const createProfile = async (userId, username) => {
    const { data, error } = await supabase
        .from('profiles')
        .insert({
            id: userId,
            username: username,
        })
        .select()
        .single();

    if (error) {
        return { data: null, error };
    }

    return { data, error: null };
};

export const getProfile = async (userId) => {
    const { data } = await supabase
        .from('profiles')
        .select()
        .eq('id', userId)
    return data
}
