import './menu-home.css'

import { useState, useEffect, useRef } from 'react'

import icon_left_arrow from "../assets/icons8-left-24.png"
import store_icon from "../assets/icons8-shop-96.png"
import phone_icon from "../assets/icons8-phone-contact-96.png"
import address_icon from "../assets/icons8-address-96.png"
import sheet_icon from "../assets/icons8-google-docs-96.png"
import SettingCard from "./card/setting-card.tsx"

import './card/setting-card.css'
import ConfirmPopup from './popup/confirm-popup.tsx'

import {useNavigate } from "react-router-dom"

// import RegisterPage from "./RegisterStore.tsx"


function Setting (){

    const navigate = useNavigate()

    type StoreForm = {
            storeName: string
            urlSheet: string
            address: string
            phone: string
        }

    const EMPTY_FORM: StoreForm = {
        storeName: "",
        urlSheet: "",
        address: "",
        phone: ""
    }
    
    const [storeForm, setStoreName] = useState<StoreForm>(EMPTY_FORM)
    
    const [showConfirm, setShowConfirm] = useState(false)
    
    const isDirty = JSON.stringify(storeForm) !== localStorage.getItem("storeForm")
    
    type StoreFormErrors = Partial<Record<keyof StoreForm, string>>
    
    const [errors, setErrors] = useState<StoreFormErrors>({})

    const validate = (): StoreFormErrors => {
        const e: StoreFormErrors = {}
        console.log('testing')
        
        if (!storeForm.storeName.trim()) e.storeName = "Store name is required"
        if (!storeForm.address.trim()) e.address = "Address is required"
        if (!storeForm.phone.trim()) e.phone = "Phone is required"
        if (!storeForm.urlSheet.trim()) e.urlSheet = "Sheet URL is required"

        return e
    }
    const handleSave = () => {
        // save logic here
        console.log("Saved", storeForm)
        // e.preventDefault()

        const validationErrors = validate()

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }
        localStorage.setItem("storeForm", JSON.stringify(storeForm))
    }

    const handleSaveClick = () => {
        const validationErrors = validate()

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }

        setErrors({})
        setShowConfirm(true)
    }
    
    const handleReset = () => {
        const data = localStorage.getItem("storeForm")
        console.log(data)
        if (data) {
            setStoreName(JSON.parse(data))
        }
    }

    const backClick = () => {
        navigate("/home", { replace: true })
    }
    
    useEffect(()=>{
        const storeFormStorage = localStorage.getItem("storeForm")
        if (storeFormStorage){
            setStoreName(JSON.parse(storeFormStorage))
        }else {
            setStoreName(EMPTY_FORM)
        }
    }, [])
    return (
        <div>
            <header className="top-navbar">
                <div className="top-left">
                <button className="button-back" type='button' onClick={backClick}>
                    <div className="div-button-back">
                    <img src={icon_left_arrow} alt="Back" />
                    <span>Back</span>
                    </div>
                </button>
                </div>
            </header>

            <main className='page-background'>
                <h2>Setting</h2>
                <span>Manage Your Store Information</span>
                <form>
                    <SettingCard 
                        icon={store_icon}
                        label="Store Name"
                        value={storeForm.storeName}
                        required
                        error={errors.storeName}
                        onChange={(v) =>
                            setStoreName({ ...storeForm, storeName: v })
                        }
                        />
                    
                    <SettingCard 
                        icon={address_icon}
                        label="Address"
                        value={storeForm.address}
                        required
                        error={errors.address}
                        onChange={(v) =>
                            setStoreName({ ...storeForm, address: v })
                        }
                        />

                    <SettingCard 
                        icon={phone_icon}
                        label="Phone Number"
                        value={storeForm.phone}
                        required
                        error={errors.phone}
                        onChange={(v) =>
                            setStoreName({ ...storeForm, phone: v })
                        }
                        />

                    <SettingCard 
                        icon={sheet_icon}
                        label="URL Gsheet"
                        value={storeForm.urlSheet}
                        required
                        error={errors.urlSheet}
                        onChange={(v) =>
                            setStoreName({ ...storeForm, urlSheet: v })
                        }
                        />
                    
                    <div className='div-button'>
                        <button type="button" className='button-reset' onClick={handleReset} disabled={!isDirty}>
                            Reset
                        </button>
                        <button type="button" className='button-save' onClick={handleSaveClick} disabled={!isDirty}>
                            Save Changes
                        </button>
                    </div>  
                </form>
                {showConfirm && (
                    <ConfirmPopup
                        onCancel={() => setShowConfirm(false)}
                        onConfirm={() => {
                            setShowConfirm(false)
                            handleSave()
                        }}
                    />
                )}
            </main>
        </div>
    )
}

export default Setting
