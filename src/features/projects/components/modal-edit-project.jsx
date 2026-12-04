import { useEffect, useState } from 'react';

import styles from '../../../components/layout/modal/modal.module.css';
import Button from '../../../components/ui/button/button';
import Input from '../../../components/ui/input/input';
import Field from '../../../components/ui/field/Field';

import formStyles from '../../../components/layout/form/form.module.css';

import { updateProjectRecord } from '../services/project-service';

function ModalEditProject({
    project,
    clients,
    projectTypes,
    projectStatuses,
    userId,
    onClose,
    onSaved
}) {
    const [projectName, setProjectName] = useState('');
    const [clientId, setClientId] = useState('');
    const [projectTypeId, setProjectTypeId] = useState('');
    const [projectStatusId, setProjectStatusId] = useState('');
    const [projectDeadline, setProjectDeadline] = useState('');
    const [description, setDescription] = useState('');

    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (!project) return;

        setProjectName(project.name || '');
        setClientId(project.client_id || '');
        setProjectTypeId(project.project_type_id || '');
        setProjectStatusId(project.status_id || '');
        setProjectDeadline(project.delivery_date || '');
        setDescription(project.description || '');

    }, [project]);

    async function handleSubmit(e) {
        e.preventDefault();

        setLoading(true);
        setErrorMessage('');

        try {

            const updatedProject = await updateProjectRecord(
                project.id,
                {
                    name: projectName,
                    client_id: clientId,
                    project_type_id: projectTypeId,
                    status_id: projectStatusId,
                    delivery_date: projectDeadline,
                    description
                },
                userId
            );


            await onSaved?.(updatedProject);


            onClose();

        } catch (error) {
            setErrorMessage(error.message || 'Não foi possível atualizar o projeto.');

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={styles.modalOverlay}>
            <div className={`${styles.modal} ${styles.modalEdit}`}>
                <h3>Editar projeto</h3>

                <form
                    className={`${formStyles.defaultForm} ${formStyles.bottomMargin}`}
                    onSubmit={handleSubmit}
                >
                    <Input
                        name="projectName"
                        label="Nome do projeto"
                        className="simpleInput"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        required
                    />

                    <Field label="Cliente" name="clientId">
                        <select
                            name="clientId"
                            value={clientId}
                            onChange={(e) => setClientId(e.target.value)}
                            required
                        >
                            <option value="" disabled>Selecione um cliente</option>

                            {clients.map((client) => (
                                <option key={client.id} value={client.id}>
                                    {client.name}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <Field label="Tipo de projeto" name="projectTypeId">
                        <select
                            name="projectTypeId"
                            value={projectTypeId}
                            onChange={(e) => setProjectTypeId(e.target.value)}
                            required
                        >
                            <option value="" disabled>Selecione um tipo</option>

                            {projectTypes.map((type) => (
                                <option key={type.id} value={type.id}>
                                    {type.name}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <Field label="Status do projeto" name="projectStatusId">
                        <select
                            name="projectStatusId"
                            value={projectStatusId}
                            onChange={(e) => setProjectStatusId(e.target.value)}
                            required
                        >
                            <option value="" disabled>Selecione um status</option>

                            {projectStatuses.map((status) => (
                                <option key={status.id} value={status.id}>
                                    {status.name}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <Input
                        name="projectDeadline"
                        label="Prazo final"
                        type="date"
                        className="simpleInput"
                        value={projectDeadline}
                        onChange={(e) => setProjectDeadline(e.target.value)}
                        required
                    />

                    <Input
                        name="description"
                        label="Descrição do projeto"
                        className="simpleInput"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    {errorMessage && (
                        <p role="alert">{errorMessage}</p>
                    )}

                    <div className={styles.containerBtn}>
                        <Button
                            className="secondaryBtn"
                            type="button"
                            onClick={onClose}
                            disabled={loading}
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
    );
}

export default ModalEditProject;