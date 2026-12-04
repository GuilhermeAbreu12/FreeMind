import { useState } from 'react';
import styles from '../styles/project-settings.module.css';
import { BsFillPencilFill } from 'react-icons/bs';
import { FaTrashCan } from 'react-icons/fa6'
import PriceItemForm from './price-item-form';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

function FunctionalityPricesSection({
    functionalities,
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

    function handleEdit(functionality) {
        if (functionality.is_default) return;

        setEditingId(functionality.id ?? functionality.tempId);
        setIsFormOpen(true);
    }
    function handleCancel() {
        setEditingId(null);
        setIsFormOpen(false);
    }

    function handleSubmit(data) {
        if (editingId !== null) {
            onUpdate(editingId, data);
        } else {
            onAdd(data);
        }

        handleCancel();
    }

    function handleRemove(functionality) {
        if (!functionality.is_default)
            onRemove(functionality.id ?? functionality.tempId);
    }

    return (
        <section className={styles.settingsSection}>
            <header className={styles.sectionHeader}>
                <div>
                    <h2>Preços por funcionalidade</h2>
                    <p>
                        Defina valores padrão para as principais funcionalidades
                        dos seus projetos.
                    </p>
                </div>
            </header>

            <div className={styles.tableContainer}>
                <table className={styles.pricesTable}>
                    <thead>
                        <tr>
                            <th>Funcionalidade principal</th>
                            <th>Valor sugerido</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {functionalities.map(functionality => (
                            <tr key={functionality.id ?? functionality.tempId}>
                                <td>{functionality.name}</td>

                                <td className={styles.priceCell}>
                                    {currencyFormatter.format(functionality.suggested_price)}
                                </td>

                                <td>
                                    <div className={styles.tableActions}>
                                        {functionality.is_default === true ? '' : 
                                        <>
                                            <button
                                                type="button"
                                                className={`${styles.actionButton} ${styles.editButton}`}
                                                onClick={() => handleEdit(functionality)}
                                                aria-label={`Editar ${functionality.name}`}
                                                title="Editar"
                                            >
                                                <BsFillPencilFill />
                                            </button>

                                            <button
                                                type="button"
                                                className={`${styles.actionButton} ${styles.deleteButton}`}
                                                onClick={() => handleRemove(functionality)}
                                                aria-label={`Excluir ${functionality.name}`}
                                                title="Excluir"
                                            >
                                                <FaTrashCan />
                                            </button>
                                        </>}
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {functionalities.length === 0 && (
                            <tr>
                                <td colSpan="3" className={styles.emptyTable}>
                                    Nenhuma funcionalidade cadastrada.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {isFormOpen && (
                <PriceItemForm
                    key={editingId ?? 'new'}
                    initialValues={functionalities.find(
                        functionality => (functionality.id ?? functionality.tempId) === editingId
                    )}
                    priceField='suggested_price'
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
                Adicionar funcionalidade
            </button>
        </section>
    );
}

export default FunctionalityPricesSection;