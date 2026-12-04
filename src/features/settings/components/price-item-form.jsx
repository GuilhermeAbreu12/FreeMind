import { useState } from 'react';
import styles from '../styles/project-settings.module.css';

function PriceItemForm({
    initialValues,
    showDescription = false,
    showPeriod = false,
    onSubmit,
    priceField = 'price',
    onCancel
}) {
    const [name, setName] = useState(initialValues?.name ?? '');
    const [description, setDescription] = useState(
        initialValues?.description ?? ''
    );
    const [price, setPrice] = useState(
        initialValues?.[priceField] != null ? String(initialValues[priceField]) : ''
    );
    const [period, setPeriod] = useState(initialValues?.period ?? 'Mensal');

    function handleSubmit(event) {
        event.preventDefault();

        const trimmedName = name.trim();
        const numericPrice = Number(price);

        if (
            !trimmedName ||
            price === '' ||
            !Number.isFinite(numericPrice) ||
            numericPrice < 0
        ) {
            return;
        }

        const itemData = {
            name: trimmedName,
            [priceField]: numericPrice
        };

        if (showDescription) {
            itemData.description = description.trim();
        }

        if (showPeriod) {
            itemData.period = period.trim();
        }

        onSubmit(itemData);
    }

    return (
        <form className={styles.functionalityForm} onSubmit={handleSubmit}>
            <div className={styles.formField}>
                <label htmlFor="priceItemName">Nome</label>

                <input
                    id="priceItemName"
                    type="text"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    placeholder="Nome do item"
                    required
                />
            </div>

            {showDescription && (
                <div className={styles.formField}>
                    <label htmlFor="priceItemDescription">Descrição</label>

                    <input
                        id="priceItemDescription"
                        type="text"
                        value={description}
                        onChange={event => setDescription(event.target.value)}
                        placeholder="Descreva o serviço oferecido"
                    />
                </div>
            )}

            <div className={styles.formField}>
                <label htmlFor="priceItemPrice">Valor (R$)</label>

                <input
                    id="priceItemPrice"
                    type="number"
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={event => setPrice(event.target.value)}
                    placeholder="350.00"
                    required
                />
            </div>

            {showPeriod && (
                <div className={styles.formField}>
                    <label htmlFor="priceItemPeriod">Período</label>

                    <input
                        id="priceItemPeriod"
                        type="text"
                        value={period}
                        onChange={event => setPeriod(event.target.value)}
                        placeholder="Mensal"
                        required
                    />
                </div>
            )}

            <div className={styles.formActions}>
                <button type="button" onClick={onCancel}>
                    Cancelar
                </button>

                <button
                    type="submit"
                    disabled={
                        !name.trim() ||
                        price === '' ||
                        !Number.isFinite(Number(price)) ||
                        Number(price) < 0
                    }
                >
                    {initialValues ? 'Salvar alterações' : 'Adicionar'}
                </button>
            </div>
        </form>
    );
}

export default PriceItemForm;