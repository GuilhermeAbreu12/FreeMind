import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'

import { useFeatures } from '../../catalogs/hooks/use-features'
import { useTechnologies } from '../../catalogs/hooks/use-technologies'
import { useMaintenancePlans } from '../../catalogs/hooks/use-maintenance-plans'
import { useProjectStatuses } from '../../catalogs/hooks/use-project-statuses'
import { useProjectTypes } from '../../catalogs/hooks/use-project-types'
import { useClients } from '../../catalogs/hooks/use-clients'
import { authContext } from '../../../contexts/AuthContext'
import { createProject } from '../services/project-service'
import { createClientRecord } from '../../catalogs/services/client-service'

import { IMaskInput } from 'react-imask'
import styles from '../styles/projects.module.css'
import Input from '../../../components/ui/input/input'
import Field from '../../../components/ui/field/Field'
import TagInput from '../../../components/ui/tag-input/tag-input';
import Button from '../../../components/ui/button/button'
import { calculateSuggestedPrice } from '../../../mocks/utils/price-utils'

const initialFormData = {
    projectName: '',
    projectDescription: '',
    projectType: '',
    projectStatus: '',
    clientName: '',
    clientType: 'pessoa-fisica',
    clientEmail: '',
    clientPhone: '',
    projectOwner: '',
    mainFeatures: [],
    excludedScope: [],
    plannedTechnologies: [],
    startDate: '',
    deliveryDate: '',
    milestones: '',
    totalValue: '',
    billingType: 'preco-fechado',
    paymentMethod: 'pix',
    installments: '',
    paymentDates: '',
    paymentStatus: 'pendente',
    contractFile: null,
    contractSignDate: '',
    legalNotes: '',
    communicationChannel: 'whatsapp',
    communicationContact: '',
    importantDecisions: '',
    scopeChanges: '',
    hasSupport: 'nao',
    warrantyPeriod: '',
    maintenancePlan: '',
    riskLevel: 'baixo',
    clientClarity: 'media',
    recurringProject: 'nao',
    portfolioAllowed: 'sim',
}

function NewProjectForm(){
    const [formData, setFormData] = useState(initialFormData)
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedClient, setSelectedClient] = useState(null);
    const [clientMode, setClientMode] = useState('existing');
    const navigate = useNavigate()

    const { features: availableFeatures } = useFeatures();
    const { technologies: availableTechnologies } = useTechnologies();
    const { maintenancePlans: availableMaintenancePlans } = useMaintenancePlans();
    const { projectStatuses: availableProjectStatuses } = useProjectStatuses();
    const { projectTypes: availableProjectTypes } = useProjectTypes();
    
    const { userID } = useContext(authContext)

    const { clients, loading: clientsLoading, refreshClients } = useClients(userID);

    const suggestedPrice = calculateSuggestedPrice(formData.mainFeatures, 'suggested_price')

    function handleChange(event){
        const { name, value, files, type } = event.target

        setFormData((currentData) => ({
            ...currentData,
            [name]: type === 'file' ? files[0] : value,
        }))
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!userID) {
            alert('Não foi possível identificar o usuário autenticado.');
            return;
        }

        if (clientMode === 'new') {
            const phoneDigits = formData.clientPhone.replace(/\D/g, '');

            if (
                phoneDigits.length > 0 &&
                phoneDigits.length !== 10 &&
                phoneDigits.length !== 11
            ) {
                alert('Informe um número de telefone válido.');
                return;
            }
        }

        try {
            setIsSubmitting(true);

            let clientId;

            if (clientMode === 'new') {
                const newClient = await createClientRecord(formData, userID);

                clientId = newClient.id;

                await refreshClients();

                setSelectedClient({
                    id: newClient.id,
                    name: newClient.name
                });
            } else {
                clientId = selectedClient?.id;
            }

            if (!clientId) {
                throw new Error('Selecione ou cadastre um cliente.');
            }

            const project = await createProject({
                userId: userID,
                formData,
                clientId
            });
            alert('Projeto cadastrado com sucesso!');
            console.log('opa')
            navigate('/home', { replace: true })

        } catch (error) {
            alert(error.message || 'Não foi possível criar o projeto.');
        } finally {
            setIsSubmitting(false);
        }
    }

    useEffect(() => {
        if (formData.communicationChannel === 'whatsapp') {
            setFormData(currentData => ({
                ...currentData,
                communicationContact: currentData.clientPhone
            }))
        }
        else if (formData.communicationChannel === 'email'){
            setFormData(currentData => ({
                ...currentData,
                communicationContact: currentData.clientEmail
            }))
        }
    }, [formData.communicationChannel, formData.clientPhone, formData.clientEmail])

    return(
        <form onSubmit={handleSubmit} className={styles.projectsForm}>
            <header className={styles.formHeader}>
                <span>Novo projeto</span>
                <h1>Cadastro do projeto</h1>
            </header>

            <section className={styles.formSection}>
                <h2>Identificação</h2>
                <div className={styles.formGrid}>
                    <Input className='inputNewProject' containerClass='containerNewProject' name='projectName' label='Nome do projeto *' title='Nome do projeto' value={formData.projectName} onChange={handleChange} required/>
                    <Field label='Tipo de projeto *' name='projectType'>
                        <select name='projectType' value={formData.projectType} onChange={handleChange} required>
                            <option value='' disabled> Selecione o tipo de projeto </option>
                            {availableProjectTypes.map(type => (
                                <option key={type.id} value={type.id}>
                                    {type.name}
                                </option>
                            ))}
                        </select>
                    </Field>
                    <Field label='Status atual *' name='projectStatus'>
                        <select name='projectStatus' value={formData.projectStatus} onChange={handleChange} required>
                            <option value='' disabled>Indisponível no momento</option>
                            {availableProjectStatuses.map((status) => (
                                <option key={status.id} value={status.id}>{status.name}</option>
                            ))}
                        </select>
                    </Field>
                    <Field label='Descrição curta do projeto *' name='projectDescription' fullWidth>
                        <textarea name='projectDescription' value={formData.projectDescription} onChange={handleChange} rows='4' placeholder='O que é, para que serve e qual problema resolve.' required />
                    </Field>
                </div>
            </section>

            <section className={styles.formSection}>
                <h2>Cliente</h2>
                <div className={`${clientMode === 'new' ? styles.formGridNew : ''} ${styles.formGrid}`}>
                    {clientMode === 'existing' ? (
                        <>
                            <div className={styles.containerSelectClientBtn}>
                                <Button
                                    className="primaryBtn"
                                    type="button"
                                    onClick={() => {
                                        setClientMode('new');
                                        setSelectedClient(null);
                                    }}
                                >
                                    + Novo cliente
                                </Button>
                            </div>

                            {clientsLoading ? (
                                <p>Carregando clientes...</p>
                            ) : clients.length > 0 ? (
                                <TagInput
                                    options={clients.map(client => ({
                                        id: client.id,
                                        name: client.name
                                    }))}
                                    value={selectedClient}
                                    onChange={setSelectedClient}
                                    selectionMode="single"
                                    allowCustom={false}
                                    showPrices={false}
                                    placeholder="Buscar cliente..."
                                />
                            ) : (
                                <p>Você ainda não possui clientes cadastrados.</p>
                            )}
                        </>
                    ) : (<>
                        <div className={`${styles.containerSelectClientBtn} ${styles.fullWidthContainer}`}>
                            <Button
                                className={'secondaryBtn fullWidthBtn'}
                                type="button"
                                onClick={() => {
                                    setClientMode('existing');
                                    setFormData(currentData => ({
                                        ...currentData,
                                        clientName: '',
                                        clientType: 'pessoa-fisica',
                                        clientEmail: '',
                                        clientPhone: '',
                                        projectOwner: ''
                                    }));
                                }}
                            >
                                Selecionar cliente existente
                            </Button>
                        </div>

                        <Input className='inputNewProject' containerClass='containerNewProject' name='clientName' label='Nome do cliente ou empresa *' title='Nome do cliente ou empresa' value={formData.clientName} onChange={handleChange} required />
                        <Field label='Tipo de cliente *' name='clientType'>
                            <select name='clientType' value={formData.clientType} onChange={handleChange} required>
                                <option value='pessoa-fisica'>Pessoa física</option>
                                <option value='pessoa-juridica'>Pessoa jurídica</option>
                            </select>
                        </Field>
                        <Input type='email' className='inputNewProject' containerClass='containerNewProject' name='clientEmail' label='E-mail principal' title='E-mail principal' value={formData.clientEmail} onChange={handleChange} />
                        <Field label='Telefone / WhatsApp' name='clientPhone'>
                            <IMaskInput
                                mask='(00) 00000-0000'
                                name='clientPhone'
                                value={formData.clientPhone}
                                onAccept={(value) => {
                                    setFormData((currentData) => ({
                                        ...currentData,
                                        clientPhone: value
                                    }))
                                }}
                                placeholder='(14) 99999-9999'
                                type='tel'
                            />
                        </Field>
                        <Field label='Responsável pelo projeto' name='projectOwner' fullWidth>
                            <Input name='projectOwner' value={formData.projectOwner} onChange={handleChange} placeholder='Preencha se o cliente for uma empresa' />
                        </Field>
                    </>)}
                </div>
            </section>

            <section className={styles.formSection}>
                <h2>Escopo</h2>
                <div className={styles.formGrid}>
                    <Field label='Funcionalidades principais' name='mainFeatures' fullWidth>
                        <TagInput
                            options={availableFeatures}
                            value={formData.mainFeatures}
                            onChange={features =>
                                setFormData(currentData => ({
                                    ...currentData,
                                    mainFeatures: features
                                }))
                            }
                        />
                    </Field>
                    <Field label='O que não está incluso' name='excludedScope' fullWidth>
                        <TagInput
                            value={formData.excludedScope}
                            showPrices={false}
                            placeholder='Lista de prevenção...'
                            onChange={excluded =>
                                setFormData(currentData => ({
                                    ...currentData,
                                    excludedScope: excluded
                                }))
                            }
                        />
                    </Field>
                    <Field label='Tecnologias previstas' name='plannedTechnologies' fullWidth>
                        <TagInput
                            options={availableTechnologies}
                            value={formData.plannedTechnologies}
                            showPrices={false}
                            placeholder='React, Node, Supabase, Flutter...' 
                            onChange={planned =>
                                setFormData(currentData => ({
                                    ...currentData,
                                    plannedTechnologies: planned
                                }))
                            }
                        />
                    </Field>
                </div>
            </section>

            <section className={styles.formSection}>
                <h2>Prazos</h2>
                <div className={styles.formGrid}>
                    <Input type='date' className='inputNewProject' containerClass='containerNewProject' name='startDate' label='Data de início' title='Data de início' value={formData.startDate} onChange={handleChange} />
                    <Input type='date' className='inputNewProject' containerClass='containerNewProject' name='deliveryDate' label='Data prevista de entrega' title='Data prevista de entrega' value={formData.deliveryDate} onChange={handleChange} />
                    <Field label='Marcos do projeto' name='milestones' fullWidth>
                        <textarea name='milestones' value={formData.milestones} onChange={handleChange} rows='3' placeholder='Protótipo, MVP, revisão, versão final...' />
                    </Field>
                </div>
            </section>

            <section className={styles.formSection}>
                <h2>Financeiro</h2>
                <div className={styles.formGrid}>
                    <Field label='Valor total do projeto *' name='totalValue' required>
                        <IMaskInput 
                            mask={Number}
                            scale={2}
                            radix=','
                            thousandsSeparator='.'
                            padFractionalZeros
                            normalizeZeros
                            mapToRadix={['.']}
                            name='totalValue'
                            title='Valor total do projeto' 
                            placeholder={`sugestão: R$ ${suggestedPrice.toFixed(2)}`} 
                            value={formData.totalValue} 
                            onAccept={(value) => {
                                setFormData((currentData) => ({
                                    ...currentData,
                                    totalValue: value
                                }))
                            }}
                        />
                    </Field>
                    <Field label='Forma de cobrança *' name='billingType'>
                        <select name='billingType' value={formData.billingType} onChange={handleChange} required>
                            <option value='preco-fechado'>Preço fechado</option>
                            <option value='por-hora'>Por hora</option>
                            <option value='por-etapa'>Por etapa</option>
                            <option value='por-dia'>Por dia</option>
                        </select>
                    </Field>
                    <Field label='Forma de pagamento *' name='paymentMethod'>
                        <select name='paymentMethod' value={formData.paymentMethod} onChange={handleChange} required>
                            <option value='pix'>Pix</option>
                            <option value='boleto'>Boleto</option>
                            <option value='transferencia'>Transferência</option>
                            <option value='cartao'>Cartão</option>
                            <option value='outro'>Outro</option>
                        </select>
                    </Field>
                    <Field label='Parcelamento' name='installments'>
                        <input name='installments' value={formData.installments} onChange={handleChange} placeholder='Ex: 50% + 50%, 3x sem juros...' />
                    </Field>
                    <Field label='Datas de pagamento' name='paymentDates' fullWidth>
                        <textarea name='paymentDates' value={formData.paymentDates} onChange={handleChange} rows='2' placeholder='Sinal, parcelas e vencimentos combinados.' />
                    </Field>
                    <Field label='Status dos pagamentos *' name='paymentStatus'>
                        <select name='paymentStatus' value={formData.paymentStatus} onChange={handleChange} required>
                            <option value='pendente'>Pendente</option>
                            <option value='aguardando-sinal'>Aguardando sinal</option>
                            <option value='parcial'>Parcial</option>
                            <option value='pago'>Pago</option>
                            <option value='atrasado'>Atrasado</option>
                        </select>
                    </Field>
                </div>
            </section>

            <section className={styles.formSection}>
                <h2>Contrato e documentos</h2>
                <div className={styles.formGrid}>
                    <Field label='Contrato anexado' name='contractFile'>
                        <input type='file' name='contractFile' onChange={handleChange} />
                    </Field>
                    <Field label='Data de assinatura' name='contractSignDate'>
                        <input type='date' name='contractSignDate' value={formData.contractSignDate} onChange={handleChange} />
                    </Field>
                    <Field label='Observações legais' name='legalNotes' fullWidth>
                        <textarea name='legalNotes' value={formData.legalNotes} onChange={handleChange} rows='3' placeholder='Direitos autorais, uso do código, NDA...' />
                    </Field>
                </div>
            </section>

            <section className={styles.formSection}>
                <h2>Comunicação</h2>
                <div className={styles.formGrid}>
                    <Field label='Canal principal *' name='communicationChannel'>
                        <select name='communicationChannel' value={formData.communicationChannel} onChange={handleChange} required>
                            <option value='whatsapp'>WhatsApp</option>
                            <option value='instagram'>Instagram</option>
                            <option value='email'>E-mail</option>
                            <option value='discord'>Discord</option>
                            <option value='slack'>Slack</option>
                            <option value='reuniao'>Reuniões</option>
                            <option value='outro'>Outro</option>
                        </select>
                    </Field>
                    <Field label='Contato do canal' name='communicationContact'>
                        <Input name='communicationContact' value={formData.communicationContact} onChange={handleChange} placeholder='Ex: @cliente02' />
                    </Field>
                    <Field label='Registro de decisões importantes' name='importantDecisions' fullWidth>
                        <textarea name='importantDecisions' value={formData.importantDecisions} onChange={handleChange} rows='3' placeholder='Principais decisões e aprovações já combinadas.' />
                    </Field>
                    <Field label='Alterações de escopo' name='scopeChanges' fullWidth>
                        <textarea name='scopeChanges' value={formData.scopeChanges} onChange={handleChange} rows='3' placeholder='Data, o que mudou e impacto em prazo ou valor.' />
                    </Field>
                </div>
            </section>

            <section className={styles.formSection}>
                <h2>Manutenção e sinais inteligentes</h2>
                <div className={styles.formGrid}>
                    <Field label='Inclui suporte após entrega?' name='hasSupport'>
                        <select name='hasSupport' value={formData.hasSupport} onChange={handleChange}>
                            <option value='nao'>Não</option>
                            <option value='sim'>Sim</option>
                        </select>
                    </Field>
                    <Field label='Período de garantia' name='warrantyPeriod'>
                        <Input name='warrantyPeriod' value={formData.warrantyPeriod} onChange={handleChange} placeholder='Ex: 30 dias, 3 meses...' />
                    </Field>
                    <Field label='Plano de manutenção' name='maintenancePlan'>
                        <select name="maintenancePlan" value={formData.maintenancePlan} onChange={handleChange} >
                            <option value="">Nenhum</option>

                            {availableMaintenancePlans.map((plan) => (
                                <option key={plan.id} value={plan.id}>
                                    {plan.name}
                                </option>
                            ))}
                        </select>
                    </Field>
                    <Field label='Risco percebido *' name='riskLevel'>
                        <select name='riskLevel' value={formData.riskLevel} onChange={handleChange} required>
                            <option value='baixo'>Baixo</option>
                            <option value='medio'>Médio</option>
                            <option value='alto'>Alto</option>
                        </select>
                    </Field>
                    <Field label='Nível de clareza do cliente *' name='clientClarity'>
                        <select name='clientClarity' value={formData.clientClarity} onChange={handleChange} required>
                            <option value='baixa'>Baixa</option>
                            <option value='media'>Média</option>
                            <option value='alta'>Alta</option>
                        </select>
                    </Field>
                    <Field label='Projeto recorrente?' name='recurringProject'>
                        <select name='recurringProject' value={formData.recurringProject} onChange={handleChange}>
                            <option value='nao'>Não</option>
                            <option value='sim'>Sim</option>
                        </select>
                    </Field>
                    <Field label='Pode ir para portfólio?' name='portfolioAllowed'>
                        <select name='portfolioAllowed' value={formData.portfolioAllowed} onChange={handleChange}>
                            <option value='sim'>Sim</option>
                            <option value='nao'>Não</option>
                            <option value='consultar'>Consultar depois</option>
                        </select>
                    </Field>
                </div>
            </section>

            <div className={styles.formActions}>
                <button type='submit' disabled={isSubmitting}>
                    {isSubmitting ? 'Criando projeto...' : 'Criar projeto'}
                </button>
            </div>
        </form>
    )
}

export default NewProjectForm;
