import './Button.css'

const Button = ({ children, primary = false, onClick, type = 'button', disabled = false }) => {
  return (
    <button 
      className={`btn ${primary ? 'btn--primary' : 'btn--secondary'}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export default Button
