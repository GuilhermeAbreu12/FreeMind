import { useState } from 'react';
import styles from './tag-input.module.css';

function TagInput({
    options = [],
    value = [],
    showPrices = true,
    selectionMode = 'multiple',
    allowCustom = true,
    onChange,
    placeholder = 'Digite para buscar uma funcionalidade...'
}) {
    const [search, setSearch] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const isSingle = selectionMode === 'single';

    // Normaliza o valor para facilitar a renderização.
    const selectedItems = isSingle
        ? (value ? [value] : [])
        : value;

    const normalizedSearch = search.trim().toLocaleLowerCase('pt-BR');

    const selectedNames = selectedItems.map(item =>
        item.name.trim().toLocaleLowerCase('pt-BR')
    );

    const suggestions = options.filter(option => {
        const normalizedName = option.name.trim().toLocaleLowerCase('pt-BR');

        return (
            normalizedName.includes(normalizedSearch) &&
            !selectedNames.includes(normalizedName)
        );
    });

    const exactMatch = options.some(option =>
        option.name.trim().toLocaleLowerCase('pt-BR') === normalizedSearch
    );

    const canAddCustom =
        !isSingle &&
        allowCustom &&
        normalizedSearch.length > 0 &&
        !exactMatch &&
        !selectedNames.includes(normalizedSearch);

    function handleSelect(option) {
        if (isSingle) {
            onChange(option);
            setSearch('');
            setIsFocused(false);
            return;
        }

        const alreadySelected = value.some(item =>
            item.id === option.id ||
            item.name.trim().toLocaleLowerCase('pt-BR') ===
                option.name.trim().toLocaleLowerCase('pt-BR')
        );

        if (alreadySelected) return;

        onChange([
            ...value,
            {
                id: option.id,
                name: option.name,
                suggested_price: Number(option.suggested_price) || 0,
                isCustom: false
            }
        ]);

        setSearch('');
    }

    function handleAddCustom() {
        const name = search.trim();

        if (!name || !canAddCustom) return;

        onChange([
            ...value,
            {
                id: null,
                tempId: crypto.randomUUID(),
                name,
                suggested_price: 0,
                isCustom: true
            }
        ]);

        setSearch('');
    }

    function handleRemove(itemToRemove) {
        if (isSingle) {
            onChange(null);
            return;
        }

        onChange(
            value.filter(item => item !== itemToRemove)
        );
    }

    function handleKeyDown(event) {
        if (event.key === 'Enter') {
            event.preventDefault();

            if (suggestions.length > 0) {
                handleSelect(suggestions[0]);
                return;
            }

            if (canAddCustom) {
                handleAddCustom();
            }
        }

        if (event.key === 'Escape') {
            setIsFocused(false);
        }
    }

    function formatPrice(price) {
        return Number(price || 0).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    }

    return (
        <div className={styles.tagInputContainer}>
            <div className={styles.inputWrapper}>
                <div className={styles.selectedTags}>
                    {selectedItems.map(item => (
                        <div
                            key={item.id ?? item.tempId}
                            className={styles.optionTag}
                        >
                            <span className={styles.optionName}>
                                {item.name}
                            </span>

                            <button
                                type="button"
                                className={styles.removeOption}
                                onClick={() => handleRemove(item)}
                                aria-label={`Remover ${item.name}`}
                                title={`Remover ${item.name}`}
                            >
                                ×
                            </button>
                        </div>
                    ))}

                    <input
                        type="text"
                        value={search}
                        onChange={event => setSearch(event.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        onKeyDown={handleKeyDown}
                        placeholder={
                            selectedItems.length === 0
                                ? placeholder
                                : isSingle
                                    ? ''
                                    : 'Adicionar outra...'
                        }
                        autoComplete="off"
                        disabled={isSingle && selectedItems.length > 0}
                        aria-label={
                            isSingle
                                ? 'Buscar cliente'
                                : 'Buscar ou adicionar funcionalidade'
                        }
                    />
                </div>

                {isFocused && normalizedSearch && (
                    <div className={styles.suggestions}>
                        {suggestions.map(option => (
                            <button
                                key={option.id}
                                type="button"
                                className={styles.suggestion}
                                onMouseDown={event => event.preventDefault()}
                                onClick={() => handleSelect(option)}
                            >
                                <span>{option.name}</span>

                                {showPrices && (
                                    <span className={styles.suggestionPrice}>
                                        {formatPrice(option.suggested_price)}
                                    </span>
                                )}
                            </button>
                        ))}

                        {canAddCustom && (
                            <button
                                type="button"
                                className={styles.customSuggestion}
                                onMouseDown={event => event.preventDefault()}
                                onClick={handleAddCustom}
                            >
                                <span>+ Adicionar "{search.trim()}"</span>

                                {showPrices && (
                                    <span className={styles.customPrice}>
                                        Personalizada · R$ 0,00
                                    </span>
                                )}
                            </button>
                        )}

                        {suggestions.length === 0 && !canAddCustom && (
                            <p className={styles.emptySuggestions}>
                                {isSingle
                                    ? 'Nenhum cliente encontrado.'
                                    : 'Nenhuma funcionalidade encontrada.'}
                            </p>
                        )}
                    </div>
                )}
            </div>

            <span className={styles.helperText}>
                {isSingle
                    ? 'Selecione um cliente cadastrado. Para trocar, remova o cliente atual.'
                    : 'Selecione uma sugestão ou pressione Enter para adicionar uma funcionalidade personalizada.'}
            </span>
        </div>
    );
}

export default TagInput;
