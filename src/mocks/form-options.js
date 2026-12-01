
export const PROJECT_TYPES = [
    {
        id: 1,
        name: 'Site institucional',
        code: 'site-institucional',
        isDefault: true,
        isActive: true
    },
    {
        id: 2,
        name: 'E-commerce',
        code: 'e-commerce',
        isDefault: true,
        isActive: true
    },
    {
        id: 3,
        name: 'Sistema web',
        code: 'sistema-web',
        isDefault: true,
        isActive: true
    },
    {
        id: 4,
        name: 'Aplicativo mobile',
        code: 'app-mobile',
        isDefault: true,
        isActive: true
    },
    {
        id: 5,
        name: 'Landing page',
        code: 'landing-page',
        isDefault: true,
        isActive: true
    },
    {
        id: 6,
        name: 'Manutenção',
        code: 'manutencao',
        isDefault: true,
        isActive: true
    },
    {
        id: 7,
        name: 'Outro',
        code: 'outro',
        isDefault: true,
        isActive: true
    }
];

export const PROJECT_STATUSES = [
    {
        id: 1,
        name: 'Em negociação',
        code: 'negociacao',
        isDefault: true,
        isActive: true
    },
    {
        id: 2,
        name: 'Em planejamento',
        code: 'planejamento',
        isDefault: true,
        isActive: true
    },
    {
        id: 3,
        name: 'Em desenvolvimento',
        code: 'desenvolvimento',
        isDefault: true,
        isActive: true
    },
    {
        id: 4,
        name: 'Aguardando cliente',
        code: 'aguardando-cliente',
        isDefault: true,
        isActive: true
    },
    {
        id: 5,
        name: 'Pausado',
        code: 'pausado',
        isDefault: true,
        isActive: true
    },
    {
        id: 6,
        name: 'Finalizado',
        code: 'finalizado',
        isDefault: true,
        isActive: true
    }
];
export const FUNCTIONALITY_PRICES = [
    {
        id: 1,
        name: 'Autenticação de usuários',
        description: 'Cadastro, login e recuperação de senha',
        price: 450,
        isDefault: true
    },
    {
        id: 2,
        name: 'Painel administrativo',
        description: 'Área de gerenciamento de conteúdo',
        price: 800,
        isDefault: true
    },
    {
        id: 3,
        name: 'Integração com API',
        description: 'Integração com serviços externos',
        price: 350,
        isDefault: true
    },
    {
        id: 4,
        name: 'Sistema de pagamentos',
        description: 'Integração com meios de pagamento',
        price: 600,
        isDefault: true
    }
];

export const MAINTENANCE_PLANS = [
    {
        id: 1,
        name: 'Básico',
        description: 'Correções e suporte técnico',
        price: 150,
        period: 'Mensal',
        isDefault: true
    },
    {
        id: 2,
        name: 'Intermediário',
        description: 'Suporte, correções e pequenas atualizações',
        price: 300,
        period: 'Mensal',
        isDefault: true
    },
    {
        id: 3,
        name: 'Avançado',
        description: 'Suporte prioritário e atualizações contínuas',
        price: 500,
        period: 'Mensal',
        isDefault: true
    }
];