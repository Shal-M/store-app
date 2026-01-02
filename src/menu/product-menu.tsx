import { useState, useEffect } from 'react'

import './menu-home.css'

import {useNavigate, Outlet } from "react-router-dom"

import add_icon from "../assets/icons8-add-24.png"
import ProductCardMenu from "./card/product-card-menu.tsx"

function Product (){
    const navigate = useNavigate()

    const handleAddProduct = () => {
        console.log('addproduct')
        navigate("/product/addproduct", {replace: true})
    }

  return (
    <div>
        <div className='content-product'>
            <h3 className='title-page'>Product</h3>
            <button className='button-primer' type='button' onClick={handleAddProduct}> 
                <img src={add_icon}>
                </img>
            Add</button>
        </div>
        <div>
            <ProductCardMenu>

            </ProductCardMenu>
        </div>
    </div>
  )
}


export default Product
