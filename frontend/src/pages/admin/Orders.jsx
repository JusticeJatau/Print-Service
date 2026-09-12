import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import AdminSidebar from '../../components/admin/AdminSidebar'
import OrdersTable from '../../components/admin/OrdersTable'
import api from '../../services/api'
function AdminOrders(){
 const [orders,setOrders]=useState([]),[filter,setFilter]=useState('all'),[loading,setLoading]=useState(true)
 const load=useCallback(async()=>{setLoading(true);try{const {data}=await api.get('/admin/orders',{params:{status:filter}});setOrders(data.data.orders)}catch(err){toast.error(err.response?.data?.message||'Could not load orders')}finally{setLoading(false)}},[filter])
 useEffect(()=>{load()},[load])
 const update=async(orderId,status)=>{try{const {data}=await api.put(`/admin/orders/${orderId}/status`,{status});setOrders(list=>list.map(item=>item.orderId===orderId?data.data:item));toast.success('Status updated')}catch(err){toast.error(err.response?.data?.message||'Update failed')}}
 return <div className="flex min-h-screen bg-[#f4f6f9]"><AdminSidebar/><main className="min-w-0 flex-1 p-5 sm:p-8"><div className="mx-auto max-w-7xl"><div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Fulfilment</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">Print queue</h1><p className="mt-1 text-[#697386]">Move paid orders from received to collected.</p></div><select value={filter} onChange={e=>setFilter(e.target.value)} className="field bg-white sm:w-48"><option value="all">All statuses</option>{['pending','printing','ready','completed','cancelled'].map(s=><option key={s}>{s}</option>)}</select></div>{loading?<div className="surface p-12 text-center text-[#697386]">Loading the queue…</div>:<OrdersTable orders={orders} onUpdateStatus={update}/>}</div></main></div>
}
export default AdminOrders
