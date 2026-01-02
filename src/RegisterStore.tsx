import { useState, useEffect } from 'react'

import './RegisterStore.css'

import { useNavigate } from "react-router-dom"

import icon_shop from "./assets/icons8-shop-90 (1).png"

function RegisterStore() {
  const navigate = useNavigate()

  type StoreForm = {
      storeName: string
      urlSheet: string
      address: string
      phone: string
    }

  useEffect(()=>{
    const storeFormStorage = localStorage.getItem("storeForm")

    if (storeFormStorage){
      setStoreName(JSON.parse(storeFormStorage))
    }
  }, [])

  type StoreFormErrors = Partial<Record<keyof StoreForm, string>>

  const [errors, setErrors] = useState<StoreFormErrors>({})

  const validate = (): StoreFormErrors => {
    const newErrors: StoreFormErrors = {}

    if (!storeForm.storeName.trim()) {
      newErrors.storeName = "Store name is required"
    }

    if (!storeForm.address.trim()) {
      newErrors.address = "Address is required"
    }

    if (!storeForm.phone.trim()) {
      newErrors.phone = "Phone is required"
    }

    if (!storeForm.urlSheet.trim()) {
      newErrors.urlSheet = "URL Sheet is required"
    }

    return newErrors
  }

  const [storeForm, setStoreName] = useState<StoreForm>({
    storeName:"",
    urlSheet:"",
    address:"",
    phone:""
  })
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    console.log(e.target.name, e.target.value)
    setStoreName(prev => ({
      ...prev,
      [name]: value
    }))

    setErrors(prev => ({
      ...prev,
      [name]: ""
  }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validationErrors = validate()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    localStorage.setItem("storeForm", JSON.stringify(storeForm))

    navigate("/home", { replace: true })

    // return <
  }

  return (
    <>
      <div>
        <div className='center'>
          <img src={icon_shop} alt="Logo Shop">
          </img>
          <h1>Welcome to Store App</h1>
        </div>        
        <form className='center' onSubmit={handleSubmit}>
          <div className='left-text-register'>
            <label>
              Store Name <span className='text-red'>*</span>
            </label>
          </div>
          <div className='input-div'>
            <input className="input-form" name="storeName" type='text' value={storeForm.storeName} onChange={handleChange} placeholder='Your Store Name'/>
            {errors.storeName && (
              <p className="error-text">{errors.storeName}</p>
            )}
          </div>
          <div className='left-text-register'>
            <label>
              Address <span className='text-red'>*</span>
            </label>
          </div>
          <div className='input-div'>
            <input type='text' name="address" className="input-form" value={storeForm.address} onChange={handleChange} placeholder='Your Address'/>
            {errors.address && (
              <p className="error-text">{errors.address}</p>
            )}
          </div>
          <div className='left-text-register'>
            <label>
              Phone <span className='text-red'>*</span>
            </label>
          </div>
          <div className='input-div'>
            <input type='text' name="phone" className="input-form" value={storeForm.phone} onChange={handleChange} placeholder='Your Phone'/>
            {errors.phone && (
              <p className="error-text">{errors.phone}</p>
            )}
          </div>
          <div className='left-text-register'>
            <label>
              URL Sheet <span className='text-red'>*</span>
            </label>
          </div>
          <div className='input-div'>
            <input type='text' name="urlSheet" className="input-form" value={storeForm.urlSheet} onChange={handleChange} placeholder='URL Sheet for Save Data'/>
            {errors.urlSheet && (
              <p className="error-text">{errors.urlSheet}</p>
            )}
          </div>

          <div className='button-div'>
            <button
              type="submit"
              className='button-class-register'
            >
              Continue to Next Step
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default RegisterStore
