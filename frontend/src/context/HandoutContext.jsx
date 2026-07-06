import { createContext, useContext, useState, useEffect,  } from "react"
import api from "../services/api"

const PricingContext = createContext()

const HandoutContext = ({children}) => {
    const [pricing, setPricing] = useState([])

    useEffect(()=>{
        const init = async()=>{
            const req = await api.get("/pricing")
            setPricing(req.data.data)
        }
        init()
    }, [])

  return (
    <PricingContext.Provider value={{
        pricing,
    }}>
        {children}
    </PricingContext.Provider>
  )
}

export default HandoutContext

export function useHandout() {
  const context = useContext(PricingContext)
  if (!context) {
    throw new Error('useAuth must be used within an PricingProvider')
  }
  return context
}
