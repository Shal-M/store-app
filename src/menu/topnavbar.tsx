import { useState, useEffect, useRef } from 'react'

import logo_profile from '../assets/icons8-profile-32.png'
import arrow_up from '../assets/icons8-collapse-arrow-24.png'
import arrow_bootom from '../assets/icons8-expand-arrow-24.png'
import setting_logo from '../assets/icons8-settings-24.png'

import './menu-home.css'

import { useNavigate } from "react-router-dom"
// import LoadingScreen, {MainApp} from "./LoadingScreen.tsx"
// import RegisterPage from "./RegisterStore.tsx"

function TopNavBar() {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null)

    type StoreForm = {
        storeName: string
        urlSheet: string
        address: string
        phone: string
    }
    
    const [storeForm, setStoreName] = useState<StoreForm>({
        storeName:"",
        urlSheet:"",
        address:"",
        phone:""
    })

    const navigate = useNavigate();

    const goToSetting = () => {
      navigate("/setting");
    };
    
    useEffect(()=>{
        const storeFormStorage = localStorage.getItem("storeForm") || '{}'
        if (storeFormStorage){
            setStoreName(JSON.parse(storeFormStorage))
        }
        const handleClickOutside = (e: MouseEvent) => {
          if (
            dropdownRef.current &&
            e.target instanceof Node &&
            !dropdownRef.current.contains(e.target)
          ) {
            setOpen(false)
          }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [])


    return (
      <header className="top-navbar">
        <div className="top-left">
          <h3 className="app-title">{storeForm.storeName}</h3>
        </div>
      
        <div className="profile" ref={dropdownRef}>
          <button onClick={() => setOpen(!open)} className='button-profile'>
            <div>
            <img src={logo_profile} alt="logo_profile"></img>
             <img
                src={open ? arrow_up : arrow_bootom}
                alt="toggle"
                className="arrow-icon"
              />
            </div>
          </button>

          {open && (
            <div className="profile-dropdown">
              <div>
                <button className="dropdown-item" onClick={goToSetting}>
                  <img src={setting_logo}></img>
                  <span className='dropdown-text'>
                    Setting
                  </span>
                  {/* <span className="icon-placeholder"></span> */}
                </button>
              </div>
            </div>
          )}
      </div>
        
      </header>
    )
}

export default TopNavBar
