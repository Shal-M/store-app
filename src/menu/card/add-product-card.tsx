import './setting-card.css'

// import icon_left_arrow from "../assets/icons8-left-24.png"

// import RegisterPage from "./RegisterStore.tsx"

type AddProductCardProps = {
    icon?: string
    label?: string
    required?: boolean
    value?: string
    placeholder?: string
    hint?: string
    multiline?: boolean
    onChange:(val:string) => void
    error?: string
}



function AddProductCard({
  icon,
  label,
  required,
  value,
  placeholder,
  hint,
  error,
  multiline,
  onChange
}: AddProductCardProps){
    
    return (
        <div className='setting-card'>      
            <div className='setting-header'>
                <div className="setting-icon">
                    <img src={icon} alt={label} />
                </div>
                <span className="setting-label">
                    {label} {required && <span className="required">*</span>}
                </span>
            </div>
            {multiline ? (
                <textarea
                className="setting-input"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                />
            ) : (
                <input
                className="setting-input"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                />
            )}
            {error && <p className="error-text">{error}</p>}
            {hint && <small className="setting-hint">{hint}</small>}
        </div>
    )
}

export default AddProductCard
