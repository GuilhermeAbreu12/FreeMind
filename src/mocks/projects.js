import { getClientProjectCount } from "./utils/project-utils";
const rawData = [
    // Projeto original
    {
        ProjectName: 'Site E-commerce',
        ProjectType: 'E-commerce',
        ProjectStatus: 'Concluído',
        ProjectDeadline: '2026-10-17',
        ProjectDescription: 'E-commerce com painel de administrador e login de usuários para cupons',
        ClientName: 'YAHE Doces',
        ClientType: 'Jurídica',
        ClientEmail: 'contato@yahedoces.com',
        ClientPhoneNumber: '(14) 99999-9999',
        ResponsibleName: 'Arnaldo Hidalgo',
        ProjectValue: 6200,
        ProjectId: 1
    },
 
    // Projeto 2
    {
        ProjectName: 'E-commerce | Aurora',
        ProjectType: 'E-commerce',
        ProjectStatus: 'Em andamento',
        ProjectDeadline: '2026-11-28',
        ProjectDescription: 'Loja virtual com catálogo de produtos, carrinho e painel administrativo',
        ClientName: 'Cliente Aurora',
        ClientType: 'Jurídica',
        ClientEmail: 'contato@aurora.com',
        ClientPhoneNumber: '(14) 98888-8888',
        ResponsibleName: 'Gustavo Martins',
        ProjectValue: 8400,
        ProjectId: 2
    },

    // Projeto 3
    {
        ProjectName: 'Site institucional',
        ProjectType: 'Desenvolvimento Web',
        ProjectStatus: 'Concluído',
        ProjectDeadline: '2026-11-29',
        ProjectDescription: 'Site institucional responsivo para apresentação de serviços e produtos',
        ClientName: 'YAHE Doces',
        ClientType: 'Jurídica',
        ClientEmail: 'contato@yahedoces.com',
        ClientPhoneNumber: '(14) 99999-9999',
        ResponsibleName: 'Arnaldo Hidalgo',
        ProjectValue: 6200,
        ProjectId: 3
    },

    // Projeto 4
    {
        ProjectName: 'Plataforma web',
        ProjectType: 'Desenvolvimento Web',
        ProjectStatus: 'Em andamento',
        ProjectDeadline: '2026-11-30',
        ProjectDescription: 'Plataforma web com autenticação e gerenciamento de informações',
        ClientName: 'Studio Norte',
        ClientType: 'Jurídica',
        ClientEmail: 'contato@studionorte.com',
        ClientPhoneNumber: '(14) 97777-7777',
        ResponsibleName: 'Marina Costa',
        ProjectValue: 5500,
        ProjectId: 4
    },

    // Projeto 5
    {
        ProjectName: 'Dashboard financeiro',
        ProjectType: 'Dashboard',
        ProjectStatus: 'Pausado',
        ProjectDeadline: '2026-12-12',
        ProjectDescription: 'Dashboard para acompanhamento financeiro e visualização de indicadores',
        ClientName: 'Marina Design',
        ClientType: 'Jurídica',
        ClientEmail: 'contato@marinadesign.com',
        ClientPhoneNumber: '(14) 96666-6666',
        ResponsibleName: 'Marina Costa',
        ProjectValue: 4900,
        ProjectId: 5
    }
];


export const PROJECTS = [
    ...rawData.map(project => ({
        Id: project.ProjectId,
        Name: project.ProjectName,
        Client: project.ClientName,
        Responsible: project.ResponsibleName,
        Type: project.ProjectType,
        Status: project.ProjectStatus,
        Deadline: project.ProjectDeadline,
        Description: project.ProjectDescription,
        Value: project.ProjectValue
    }))
];

const uniqueClients = [
    ...new Set(rawData.map(project => project.ClientName))
];
export const CLIENTS = uniqueClients.map(clientName => {
    const client = rawData.find(
        project => project.ClientName === clientName
    );

    return {
        Name: client.ClientName,
        Type: client.ClientType,
        Email: client.ClientEmail,
        PhoneNumber: client.ClientPhoneNumber,
        ResponsibleName: client.ResponsibleName,
        NumberProjects: getClientProjectCount(
            PROJECTS,
            clientName
        )
    };
});