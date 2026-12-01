import styles from './input.module.css'
function Input({
    type = 'text',
    className = '',
    name = '',
    title = '',
    label = '',
    value = '',
    autoComplete = 'text',
    onChange,
    containerClass = ''
}) {
    return (
        <div className={styles[containerClass]}>
            <label htmlFor={name}>{label}</label>

            <input
                className={styles[className]}
                type={type}
                id={name}
                name={name}
                title={title}
                value={value}
                autoComplete={autoComplete}
                onChange={onChange}
                required
            />
        </div>
    )
}
export default Input;
