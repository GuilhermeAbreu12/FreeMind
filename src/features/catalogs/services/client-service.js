import { supabase } from '../../../lib/supabase';

export async function getClients(userId) {
    if (!userId) {
        throw new Error('Usuário não identificado.');
    }

    const { data, error } = await supabase
        .from('clients')
        .select(`
            id,
            name,
            client_type,
            email,
            phone,
            projects (id),
            responsible_name,
            notes,
            created_at
        `)
        .eq('user_id', userId)
        .order('name', { ascending: true });

    if (error) throw error;

    return data?.map(client => ({
        ...client,
        projectsCount: client.projects.length
    })) ?? []
}

export async function createClientRecord(clientData, userId) {
    if (!userId) {
        throw new Error('Usuário não identificado.');
    }

    const clientTypes = {
        'pessoa-fisica': 'Pessoa física',
        'pessoa-juridica': 'Pessoa jurídica'
    };

    const client = {
        user_id: userId,
        name: clientData.clientName.trim(),
        client_type: clientTypes[clientData.clientType],
        email: clientData.clientEmail?.trim() || null,
        phone: clientData.clientPhone?.trim() || null,
        responsible_name: clientData.projectOwner?.trim() || null
    };

    if (!client.client_type) {
        throw new Error('Tipo de cliente inválido.');
    }

    const { data, error } = await supabase
        .from('clients')
        .insert(client)
        .select()
        .single();

    if (error) throw error;

    return data;
}

export async function updateClientRecord(clientId, clientData, userId) {
    if (!userId) {
        throw new Error('Usuário não identificado.');
    }

    if (!clientId) {
        throw new Error('Cliente não identificado.');
    }

    const clientTypes = {
        'pessoa-fisica': 'Pessoa física',
        'pessoa-juridica': 'Pessoa jurídica'
    };

    const updatedClient = {
        name: clientData.clientName.trim(),
        client_type: clientTypes[clientData.clientType],
        email: clientData.email?.trim() || null,
        responsible_name: clientData.responsibleName?.trim() || null,
        phone: clientData.clientPhone?.trim() || null
    };

    if (!updatedClient.name) {
        throw new Error('O nome do cliente é obrigatório.');
    }

    if (!updatedClient.client_type) {
        throw new Error('Tipo de cliente inválido.');
    }

    const { data, error } = await supabase
        .from('clients')
        .update(updatedClient)
        .eq('id', clientId)
        .eq('user_id', userId)
        .select()
        .single();

    if (error) throw error;

    return data;
}
