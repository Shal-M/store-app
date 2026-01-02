import { useState, useEffect } from 'react'

import './LoadingScreen.css'
import { useNavigate } from "react-router-dom"

import icon_shop from "./assets/icons8-shop-90 (1).png"

// import RegisterStore from './RegisterStore.tsx'

function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true)

    const navigate = useNavigate()
    

    const [storeAppFormStorage, setIsAlreadyRegister] = useState(false) 

    useEffect(() => {
        
        const initApp = async () => {
        // simulate loading / checking
        await new Promise(res => setTimeout(res, 1500))

        // check localStorage, API, etc here
        const storeFormStorage = localStorage.getItem("storeForm")

        console.log('testing', storeFormStorage)

        if (storeFormStorage) {
            const parsed = JSON.parse(storeFormStorage)

            if (parsed.urlSheet) {
                setIsAlreadyRegister(true)
            }
        }

        setIsLoading(false)
    }
    initApp()
    

  }, [])

  if (isLoading) {
    return <SplashScreen />
  }
  console.log('testing', storeAppFormStorage)
  // return <SplashScreen />
  if (!storeAppFormStorage){
    navigate("/register", { replace: true })
    // return <RegisterStore />
  }else{
    navigate("/home", { replace: true })
  }

  
  // return <MainApp />

//   return (
//     <>
//     </>
//   )
}

function SplashScreen() {
  return (
    <div className='loading-screen'>
      <img src={icon_shop} alt="Logo Shop">
      </img>
      <p>Loading Store App...</p>
    </div>
  )
}

function MainApp() {
  return (
    <div>
      <h1>Welcome to Store App</h1>
    </div>
  )
}

export default LoadingScreen
export {MainApp}
