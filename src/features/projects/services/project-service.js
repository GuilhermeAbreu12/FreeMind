// Importa a instância do Supabase configurada no projeto.
import { supabase } from '../../../lib/supabase'

export async function getProjects(userId) {
    const { data, error } = await supabase
        .from('projects')
        .select(`
            *,
            client:clients!projects_client_fk (
                name,
                id,
                responsible_name
            ),
            project_type:project_types!projects_type_fk (
                name
            ),
            project_status:project_statuses!projects_status_fk (
                name
            )
        `)
        .eq('user_id', userId);

    if (error) {
        throw error;
    }
    return data;
}


// Converte valores monetários do formato brasileiro para número.
// Exemplo: "1.500,50" -> 1500.50
function parseCurrency(value) {
    // Se o valor já for numérico, não precisa convertê-lo.
    if (typeof value === 'number') return value

    // Se o valor estiver vazio, retorna zero.
    if (!value) return 0

    // Remove os pontos utilizados como separadores de milhares
    // e substitui a vírgula decimal por ponto.
    return Number(
        String(value)
            .replace(/\./g, '')
            .replace(',', '.')
    )
}


// Prepara os dados do formulário para o formato esperado
// pela tabela projects do banco de dados.
function mapProjectData(formData, userId, clientId) {

    // Converte os valores de cobrança do formulário
    // para os valores aceitos pela constraint do banco.
    const billingTypes = {
        'preco-fechado': 'Preço fechado',
        'por-hora': 'Por hora',
        'por-etapa': 'Por etapa'
    }

    // Converte os níveis de risco para o formato do banco.
    const riskLevels = {
        baixo: 'Baixo',
        medio: 'Médio',
        alto: 'Alto'
    }

    // Converte os níveis de clareza do cliente.
    const clarityLevels = {
        baixa: 'Baixa',
        media: 'Média',
        alta: 'Alta'
    }

    // Retorna um novo objeto com os nomes das colunas
    // exatamente como estão definidos na tabela projects.
    return {
        // Identificação e relacionamentos.
        user_id: userId,
        client_id: clientId,

        project_type_id: formData.projectType,
        status_id: formData.projectStatus,

        // Se nenhum plano de manutenção for selecionado,
        // envia NULL para o banco em vez de uma string vazia.
        maintenance_plan_id: formData.maintenancePlan || null,

        // Informações básicas.
        name: formData.projectName,
        description: formData.projectDescription,

        // Datas.
        start_date: formData.startDate || null,
        delivery_date: formData.deliveryDate,

        // Informações financeiras.
        total_value: parseCurrency(formData.totalValue),
        billing_type: billingTypes[formData.billingType],

        // Comunicação.
        communication_channel: formData.communicationChannel,
        communication_contact: formData.communicationContact || null,

        // Suporte e manutenção.
        includes_support: formData.hasSupport === 'sim',
        warranty_period: formData.warrantyPeriod || null,

        // Características do projeto.
        perceived_risk: riskLevels[formData.riskLevel],
        client_clarity: clarityLevels[formData.clientClarity],

        is_recurring: formData.recurringProject === 'sim',
        portfolio_allowed: formData.portfolioAllowed === 'sim',

        // Informações contratuais.
        contract_signed_at: formData.contractSignDate || null,
        legal_notes: formData.legalNotes || null
    }
}


// Cria um novo cliente na tabela clients.
// É utilizada quando o usuário opta por cadastrar
// um cliente que ainda não existe.
async function createClient(clientData, userId) {

    // Converte o tipo de cliente para o formato
    // aceito pela constraint clients_type_check.
    const clientTypes = {
        'pessoa-fisica': 'Pessoa física',
        'pessoa-juridica': 'Pessoa jurídica'
    }

    // Insere os dados do cliente no Supabase.
    const { data, error } = await supabase
        .from('clients')
        .insert({
            user_id: userId,
            name: clientData.clientName,
            client_type: clientTypes[clientData.clientType],
            email: clientData.clientEmail || null,
            phone: clientData.clientPhone || null,
            responsible_name: clientData.projectOwner || null
        })

        // Retorna somente o ID do cliente recém-criado.
        .select('id')
        .single()

    // Interrompe a execução caso ocorra algum erro.
    if (error) throw error

    // Retorna o ID para utilizá-lo no cadastro do projeto.
    return data.id
}


// Cria os relacionamentos entre o projeto e suas funcionalidades.
// Os registros são inseridos na tabela project_features.
async function createProjectFeatures(features, userId, projectId) {

    // Se não houver funcionalidades selecionadas,
    // não há nada para inserir.
    if (!features.length) return

    // Percorre as funcionalidades e prepara os registros
    // de acordo com as colunas da tabela project_features.
    const records = features.map(feature => ({
        user_id: userId,
        project_id: projectId,

        // Se a funcionalidade for personalizada,
        // seu ID será NULL, pois não existe no catálogo.
        feature_id: feature.id || null,

        // Snapshots preservam o nome e o preço utilizados
        // no momento em que o projeto foi criado.
        name_snapshot: feature.name,
        price_snapshot: Number(feature.suggested_price) || 0
    }))

    // Insere todas as funcionalidades de uma só vez.
    const { error } = await supabase
        .from('project_features')
        .insert(records)

    if (error) throw error
}


// Cria os relacionamentos entre o projeto e suas tecnologias.
// Os registros são inseridos na tabela project_technologies.
async function createProjectTechnologies(technologies, userId, projectId) {

    // Não executa a inserção se não houver tecnologias.
    if (!technologies.length) return

    // Prepara os registros para inserção.
    const records = technologies.map(technology => ({
        user_id: userId,
        project_id: projectId,

        // Permite tecnologias personalizadas sem ID de catálogo.
        technology_id: technology.id || null,

        // Preserva o nome da tecnologia no projeto.
        name_snapshot: technology.name
    }))

    // Insere todas as tecnologias de uma só vez.
    const { error } = await supabase
        .from('project_technologies')
        .insert(records)

    if (error) throw error
}


// FUTURA IMPLEMENTAÇÃO:
// Cria os pagamentos associados ao projeto.
// Os registros serão inseridos na tabela payments.

/*
async function createProjectPayments(payments, userId, projectId) {

    // Não executa a inserção se não houver pagamentos.
    if (!payments.length) return

    // Prepara os registros para inserção.
    const records = payments.map(payment => ({
        user_id: userId,
        project_id: projectId,
        description: payment.description || null,
        amount: parseCurrency(payment.amount),
        payment_method: payment.paymentMethod || null,
        status: payment.status || 'Pendente',
        due_date: payment.dueDate,
        paid_at: payment.paidAt || null
    }))

    // Insere todos os pagamentos de uma só vez.
    const { error } = await supabase
        .from('payments')
        .insert(records)

    if (error) throw error
}
*/


// FUTURA IMPLEMENTAÇÃO:
// Cria as etapas associadas ao projeto.
// Os registros serão inseridos na tabela milestones.

/*
async function createProjectMilestones(milestones, userId, projectId) {

    // Não executa a inserção se não houver etapas.
    if (!milestones.length) return

    // Prepara os registros para inserção.
    const records = milestones.map((milestone, index) => ({
        user_id: userId,
        project_id: projectId,
        title: milestone.title,
        description: milestone.description || null,
        due_date: milestone.dueDate || null,
        status: milestone.status || 'Pendente',
        position: index
    }))

    // Insere todas as etapas de uma só vez.
    const { error } = await supabase
        .from('milestones')
        .insert(records)

    if (error) throw error
}
*/


// Função principal responsável por criar um projeto
// e seus relacionamentos no banco de dados.
export async function createProject({
    userId,
    formData,
    clientId = null,
    newClient = null,

    // Mantidos como parâmetros para futura implementação.
    // Atualmente, não serão utilizados.
    // payments = [],
    // milestones = []
}) {
    try {

        // 1. Identifica o cliente que será associado ao projeto.

        // Começa utilizando o ID de um cliente já cadastrado,
        // caso tenha sido selecionado pelo usuário.
        let selectedClientId = clientId

        // Se não houver um cliente selecionado, mas houver
        // dados de um novo cliente, realiza o cadastro.
        if (!selectedClientId && newClient) {
            selectedClientId = await createClient(newClient, userId)
        }

        // Impede a criação do projeto sem um cliente associado.
        if (!selectedClientId) {
            throw new Error('Selecione um cliente ou cadastre um novo.')
        }


        // 2. Prepara e cria o projeto.

        // Converte os dados do formulário para o formato do banco.
        const projectData = mapProjectData(
            formData,
            userId,
            selectedClientId
        )

        // Insere o projeto na tabela projects.
        const { data: project, error: projectError } = await supabase
            .from('projects')
            .insert(projectData)
            .select()
            .single()

        // Interrompe a execução caso ocorra algum erro.
        if (projectError) throw projectError

        // Guarda o ID do projeto criado.
        // Ele será utilizado para associar as funcionalidades
        // e tecnologias ao projeto.
        const projectId = project.id


        // 3. Cria os relacionamentos do projeto.

        // Associa as funcionalidades selecionadas.
        await createProjectFeatures(
            formData.mainFeatures,
            userId,
            projectId
        )

        // Associa as tecnologias selecionadas.
        await createProjectTechnologies(
            formData.plannedTechnologies,
            userId,
            projectId
        )


        // 4. FUTURA IMPLEMENTAÇÃO:
        // Cadastro de pagamentos e etapas estruturadas.

        /*
        await createProjectPayments(payments, userId, projectId)

        await createProjectMilestones(milestones, userId, projectId)
        */


        // Retorna os dados do projeto criado.
        return project

    } catch (error) {

        // Registra o erro no console para facilitar a depuração.
        console.error('Erro ao criar projeto:', error)

        // Repassa o erro para quem chamou a função,
        // permitindo que o formulário apresente uma mensagem.
        throw error
    }
}

export async function updateProjectRecord(projectId, projectData, userId) {
    if (!userId) throw new Error('Usuário não identificado.');
    if (!projectId) throw new Error('Projeto não identificado.');

    const updatedProject = {
        name: projectData.name.trim(),
        client_id: projectData.client_id,
        project_type_id: projectData.project_type_id,
        status_id: projectData.status_id,
        delivery_date: projectData.delivery_date,
        description: projectData.description.trim()
    };

    if (!updatedProject.name) {
        throw new Error('O nome do projeto é obrigatório.');
    }

    if (!updatedProject.client_id ||
        !updatedProject.project_type_id ||
        !updatedProject.status_id) {
        throw new Error('Selecione o cliente, o tipo e o status.');
    }

    if (!updatedProject.delivery_date) {
        throw new Error('A data de entrega é obrigatória.');
    }

    // 2. Executa a atualização
    const { data, error } = await supabase
        .from('projects')
        .update(updatedProject)
        .eq('id', projectId)
        .eq('user_id', userId)
        .select()
        .single();

    // 3. Mostra o resultado retornado pelo Supabase
    if (error) throw error;

    return data;
}