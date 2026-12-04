import styles from './button.module.css'
function Button({id, className, type, onClick, children}){
    const classes = className
        ?.split(' ')
        .map(className => styles[className] || className)
        .join(' ');
    return(<>
        <button id={id} className={classes} type={type ? type : 'button'} onClick={onClick}>
            {children}
        </button>
    </>)
}
export default Button;