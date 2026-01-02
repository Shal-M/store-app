import './menu-home.css'

import { useState, useEffect, useRef } from 'react'

import icon_left_arrow from "../assets/icons8-left-24.png"

import './card/setting-card.css'
import AddProductCard from './card/add-product-card.tsx'

import {useNavigate } from "react-router-dom"

// import RegisterPage from "./RegisterStore.tsx"


function AddProductPage (){

    const navigate = useNavigate()

    type ProductForm = {
      product_name: string
      sell_price: number
      cost_price: number
      category: string
    }
    const [productForm, setProduct] = useState<ProductForm>({
        product_name:"",
        sell_price:0,
        cost_price:0,
        category:""
    })

    const backClick = () => {
        navigate("/product", { replace: true })
    }

    const [rawValue, setRawValue] = useState("") // "1000"

    const formatRupiah = (value: number) => {
        return  value
            ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
            : ""
    }
    const handleSellPriceChange = (value: string) => {
        const digits = value.replace(/\D/g, "")
        setProduct(prev => ({
            ...prev,
            sell_price: digits ? Number(digits) : 0
        }))
    }

    const handleCostPriceChange = (value: string) => {
        const digits = value.replace(/\D/g, "")
        setProduct(prev => ({
            ...prev,
            cost_price: digits ? Number(digits) : 0
        }))
    }

    const handleChange = (value: string) => {
        const digits = value.replace(/\D/g, "")
        setRawValue(digits)
    }

    useEffect(()=>{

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
                <h2>Add New Product</h2>
                <span>Create a new product for your store</span>
                <form>
                    <AddProductCard 
                        // icon={store_icon}
                        label="Product Name" 
                        placeholder="e.g. Tea"
                        required
                        />
                    <AddProductCard 
                        // icon={store_icon}
                        label="Selling Price" 
                        placeholder="e.g. Tea"
                        required
                        value={formatRupiah(productForm.sell_price)}
                        onChange={handleSellPriceChange}
                        />
                    <AddProductCard 
                        // icon={store_icon}
                        label="Cost Price" 
                        placeholder="e.g. Tea"
                        value={formatRupiah(productForm.cost_price)}
                        onChange={handleCostPriceChange}
                        />
                    <AddProductCard 
                        // icon={store_icon}
                        label="Category" 
                        placeholder="e.g. Tea"
                        required
                        />                        
                </form>
            </main>
        </div>
    )
}

export default AddProductPage
