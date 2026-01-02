import { useState, useEffect } from 'react'

import './menu-home.css'

import {useNavigate, Outlet } from "react-router-dom"
import TopNavBar from "./topnavbar.tsx"
import BottomNavBar from "./bottomnavbar.tsx"
// import RegisterPage from "./RegisterStore.tsx"

function Dashboard (){
  return (
      <h3>Dashboard</h3>
  )
}
function Cashier (){
  return (
      <h3>Cashier</h3>
  )
}

function Product (){
  return (
      <h3>Product</h3>
  )
}

function Setting (){
  return (
      <h3>Setting</h3>
  )
}

function MenuHome() {
  // const [isLoading, setIsLoading] = useState(true)

    const navigate = useNavigate()

    const [storeAppFormStorage, setIsAlreadyRegister] = useState(false) 

    useEffect(() => {
        // check localStorage, API, etc here
      const storeFormStorage = localStorage.getItem("storeForm")

      if (storeFormStorage) {
          const parsed = JSON.parse(storeFormStorage)
          if (parsed.urlSheet) {
              setIsAlreadyRegister(true)
          }
      }
      // setIsLoading(false)
    

  }, [])

  if (!storeAppFormStorage){
    navigate("/register", { replace: true })
    // return <RegisterStore />
  }

  return (
    <>
      <div className="app-container">
        <TopNavBar />

        <main className="content">
          <Outlet />
        </main>

        <BottomNavBar />
      </div>
    </>
  )
}

export default MenuHome
export {Dashboard, Cashier, Setting}
