import { useState } from 'react';
import styles from '../styles/project-settings.module.css';

function ConfigurableOptionsSection({
    title,
    description,
    options,
    onAdd,
    onRemove,
    placeholder,
    addButtonLabel,
    showColor = false
}) {
    const [newOption, setNewOption] = useState('');

    function handleAdd(event) {
        event.preventDefault();

        const name = newOption.trim();

        if (!name) return;

        onAdd(name);
        setNewOption('');
    }

    return (
        <section className={styles.settingsSection}>
            <header className={styles.sectionHeader}>
                <div>
                    <h2>{title}</h2>
                    <p>{description}</p>
                </div>
            </header>

            <form
                className={styles.addOptionForm}
                onSubmit={handleAdd}
            >
                <input
                    type="text"
                    value={newOption}
                    onChange={event => setNewOption(event.target.value)}
                    placeholder={placeholder}
                    aria-label={placeholder}
                />

                <button type="submit" disabled={!newOption.trim()}>
                    <span aria-hidden="true">+</span>
                    {addButtonLabel}
                </button>
            </form>

            <div className={styles.optionsList}>
                {options.map(option => (
                    <div
                        key={option.id}
                        className={styles.optionTag}
                    >
                        {showColor && (
                            <span
                                className={styles.statusColor}
                                style={{ backgroundColor: option.color || '#9ca3af' }}
                            />
                        )}

                        <span className={styles.optionName}>
                            {option.name}
                        </span>
                        {option.is_default === false ? 
                            <button
                                type="button"
                                className={styles.removeOption}
                                onClick={() => onRemove(option.id)}
                                aria-label={`Remover ${option.name}`}
                                title={`Remover ${option.name}`}
                            >
                                ×
                            </button> 
                        : ''}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ConfigurableOptionsSection;
