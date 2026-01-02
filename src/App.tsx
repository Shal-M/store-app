// import { useState, useEffect } from 'react'

import './App.css'

import { Routes, Route, Navigate } from "react-router-dom"
import LoadingScreen from "./LoadingScreen.tsx"
import RegisterPage from "./RegisterStore.tsx"
import Setting from "./menu/profile-setting.tsx"
import Product from "./menu/product-menu.tsx"
import AddProductPage from "./menu/product-add-page.tsx"
import MenuHome, {Dashboard, Cashier} from "./menu/menu-home.tsx"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/loading" />} />
      <Route path="/loading" element={<LoadingScreen />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<MenuHome />}>
        <Route path="/home" element={<Dashboard />} />
        <Route path="/cashier" element={<Cashier />} />
        <Route path="/product" element={<Product />} />
        
      </Route>
      <Route path="/product/addproduct" element={<AddProductPage />} />
      <Route path="/setting" element={<Setting />} />
    </Routes>
  )
}

export default App
