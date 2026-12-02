import styles from './input.module.css'
function Input({
    type = 'text',
    className = '',
    name = '',
    title = '',
    label = '',
    placeholder = '',
    value = '',
    autoComplete = 'text',
    onChange,
    containerClass = '',
    required = false
}) {
    return (
        <div className={styles[containerClass]}>
            <label htmlFor={name}>{label}</label>

            <input
                className={styles[className]}
                type={type}
                id={name}
                name={name}
                placeholder={placeholder}
                title={title}
                value={value}
                autoComplete={autoComplete}
                onChange={onChange}
                required={required}
            />
        </div>
    )
}
export default Input;
