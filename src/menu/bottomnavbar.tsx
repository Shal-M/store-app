// import { useState, useEffect } from 'react'

import './menu-home.css'

// import { Routes, Route, Navigate } from "react-router-dom"
import { NavLink } from "react-router-dom"
// import LoadingScreen, {MainApp} from "./LoadingScreen.tsx"
// import RegisterPage from "./RegisterStore.tsx"
import product_icon from '../assets/icons8-new-product-24.png'

function BottomNavbar() {

    return (
        <nav className="bottom-nav">
            <NavLink to="/home">🏠 Home</NavLink>
            <NavLink to="/cashier">Cashier</NavLink>
            <NavLink to="/product">
                <div>
                    <img src={product_icon}></img>
                </div>
                Product
            </NavLink>
        </nav>
    )
}

export default BottomNavbar
