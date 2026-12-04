import styles from '../../../components/layout/modal/modal.module.css'
import Button from '../../../components/ui/button/button'
import Input from '../../../components/ui/input/input'
import Field from '../../../components/ui/field/Field'
import formStyles from '../../../components/layout/form/form.module.css'
import { useState } from 'react'
import { updateClientRecord } from '../../catalogs/services/client-service'

function ModalEditClient({ client, userId, onClose, onUpdated }) {
    const clientTypes = {
        'Pessoa física': 'pessoa-fisica',
        'Pessoa jurídica': 'pessoa-juridica'
    }

    const [clientName, setClientName] = useState(client.name)
    const [email, setEmail] = useState(client.email || '')
    const [clientType, setClientType] = useState(
        clientTypes[client.client_type] || ''
    )
    const [responsibleName, setResponsibleName] = useState(
        client.responsible_name || ''
    )

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    async function handleSubmit(e) {
        e.preventDefault()

        try {
            setLoading(true)
            setError(null)

            await updateClientRecord(
                client.id,
                {
                    clientName,
                    email,
                    clientType,
                    responsibleName
                },
                userId
            )

            await onUpdated?.()
            onClose()

        } catch (err) {
            console.error('Erro ao atualizar cliente:', err)
            setError(err.message || 'Não foi possível atualizar o cliente.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.modalOverlay}>
            <div className={`${styles.modal} ${styles.modalEdit}`}>
                <h3>Editar cliente</h3>

                <form
                    className={`${formStyles.defaultForm} ${formStyles.bottomMargin}`}
                    onSubmit={handleSubmit}
                >
                    <Input
                        name="clientName"
                        label="Nome do cliente"
                        className="simpleInput"
                        value={clientName}
                        onChange={e => setClientName(e.target.value)}
                        required
                    />

                    <Field label="Tipo de cliente" name="clientType">
                        <select
                            name="clientType"
                            value={clientType}
                            onChange={e => setClientType(e.target.value)}
                            required
                        >
                            <option value="pessoa-fisica">Pessoa física</option>
                            <option value="pessoa-juridica">Pessoa jurídica</option>
                        </select>
                    </Field>

                    <Input
                        name="email"
                        label="E-mail principal"
                        className="simpleInput"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />

                    <Input
                        name="responsibleName"
                        label="Responsável"
                        className="simpleInput"
                        value={responsibleName}
                        onChange={e => setResponsibleName(e.target.value)}
                    />

                    {error && <p>{error}</p>}

                    <div className={styles.containerBtn}>
                        <Button
                            className="secondaryBtn"
                            type="button"
                            onClick={onClose}
                        >
                            Fechar
                        </Button>

                        <Button
                            className="primaryBtn"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Salvando...' : 'Salvar'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ModalEditClient;
