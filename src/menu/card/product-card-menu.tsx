import './setting-card.css'

// import icon_left_arrow from "../assets/icons8-left-24.png"

// import RegisterPage from "./RegisterStore.tsx"

type SettingCardProps = {
    icon: string
    label: string
    required?: boolean
    value: string
    placeholder?: string
    hint?: string
    multiline?: boolean
    onChange:(val:string) => void
    error?: string
}



function ProductCardMenu(){
    
    return (
        <div className='setting-card'>      
            <h3>Card Product</h3>
        </div>
    )
}

export default ProductCardMenu
