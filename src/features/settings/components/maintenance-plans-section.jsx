import { useState } from 'react';
import styles from '../styles/project-settings.module.css';
import { BsFillPencilFill } from 'react-icons/bs';
import { FaTrashCan } from 'react-icons/fa6';
import PriceItemForm from './price-item-form';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

function MaintenancePlansSection({
    plans,
    onAdd,
    onUpdate,
    onRemove
}) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);

    function handleAdd() {
        setEditingId(null);
        setIsFormOpen(true);
    }

    function handleEdit(plan) {
        if (plan.isDefault) return;
        
        setEditingId(plan.id);
        setIsFormOpen(true);
    }

    function handleCancel() {
        setEditingId(null);
        setIsFormOpen(false);
    }

    function handleSubmit(data) {
        if (editingId !== null) onUpdate(editingId, data);
        else onAdd(data);

        handleCancel();
    }

    function handleRemove(plan) {
        if (plan.isDefault) return;
        onRemove(plan.id);
    }

    const editingPlan = plans.find(plan => plan.id === editingId);

    return (
        <section className={styles.settingsSection}>
            <header className={styles.sectionHeader}>
                <div>
                    <h2>Planos de manutenção</h2>
                    <p>
                        Defina valores de referência para os serviços
                        de manutenção oferecidos aos seus clientes.
                    </p>
                </div>
            </header>

            <div className={styles.tableContainer}>
                <table className={styles.pricesTable}>
                    <thead>
                        <tr>
                            <th>Nome do plano</th>
                            <th>Descrição</th>
                            <th>Preço mensal</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {plans.map(plan => (
                            <tr key={plan.id}>
                                <td>{plan.name}</td>
                                <td>{plan.description}</td>

                                <td className={styles.priceCell}>
                                    {currencyFormatter.format(plan.price)}
                                </td>

                                <td>
                                    <div className={styles.tableActions}>
                                        {plan.isDefault === true ? '' : <>
                                            <button
                                                type="button"
                                                className={`${styles.actionButton} ${styles.editButton}`}
                                                onClick={() => handleEdit(plan)}
                                                aria-label={`Editar ${plan.name}`}
                                                title="Editar"
                                            >
                                                <BsFillPencilFill />
                                            </button>

                                            <button
                                                type="button"
                                                className={`${styles.actionButton} ${styles.deleteButton}`}
                                                onClick={() => handleRemove(plan)}
                                                aria-label={`Excluir ${plan.name}`}
                                                title="Excluir"
                                            >
                                                <FaTrashCan />
                                            </button>
                                        </>}
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {plans.length === 0 && (
                            <tr>
                                <td colSpan="4" className={styles.emptyTable}>
                                    Nenhum plano cadastrado.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {isFormOpen && (
                <PriceItemForm
                    key={editingId ?? 'new'}
                    initialValues={editingPlan}
                    showDescription
                    showPeriod
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                />
            )}

            <button
                type="button"
                className={styles.addFunctionalityButton}
                onClick={handleAdd}
            >
                <span aria-hidden="true">+</span>
                Adicionar plano
            </button>
        </section>
    );
}

export default MaintenancePlansSection;