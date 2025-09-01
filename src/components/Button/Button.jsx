import './button.css'

export const Button = ({ label, variant }) => {
    return (
        <button className={`btn ${variant}`}>
            {label}
        </button>
    )
}