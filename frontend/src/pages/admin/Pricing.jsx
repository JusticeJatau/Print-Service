import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import AdminSidebar from '../../components/admin/AdminSidebar'
import PricingForm from '../../components/admin/PricingForm'
import api from '../../services/api'
function AdminPricing(){
 const[current,setCurrent]=useState(null),[busy,setBusy]=useState(false)
 useEffect(()=>{api.get('/pricing').then(({data})=>setCurrent(data.data)).catch(()=>toast.error('Could not load pricing'))},[])
 const save=async values=>{setBusy(true);try{const{data}=await api.put('/pricing',values);setCurrent(data.data);toast.success('Pricing updated')}catch(err){toast.error(err.response?.data?.message||'Update failed')}finally{setBusy(false)}}
 return <div className="flex min-h-screen bg-[#f4f6f9]"><AdminSidebar/><main className="min-w-0 flex-1 p-5 sm:p-8"><div className="mx-auto max-w-5xl"><p className="eyebrow">Commerce</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">Pricing rules</h1><p className="mb-7 mt-1 text-[#697386]">Changes apply to new orders only.</p><div className="surface p-6 sm:p-8">{current?<PricingForm key={current.updatedAt} currentPricing={current} onSave={save} isLoading={busy}/>:<p>Loading pricing…</p>}</div></div></main></div>
}
export default AdminPricing
