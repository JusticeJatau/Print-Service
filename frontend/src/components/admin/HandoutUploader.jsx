import { useState } from 'react'
function HandoutUploader({onUpload,isLoading}){
 const [file,setFile]=useState(null),[form,setForm]=useState({title:'',course:'',description:'',price:''})
 const submit=e=>{e.preventDefault();onUpload({...form,file})}
 return <form onSubmit={submit} className="grid gap-5 md:grid-cols-2"><label className="cursor-pointer rounded-2xl border border-dashed border-[#cbd3df] bg-[#fafbfd] p-7 text-center text-sm font-medium text-[#697386] transition hover:border-[#3569e8] md:col-span-2"><input type="file" accept="application/pdf" className="hidden" onChange={e=>setFile(e.target.files[0])}/>{file?file.name:'Choose handout PDF · maximum 50 MB'}</label>{['title','course','price'].map(x=><label key={x}><span className="mb-2 block text-sm font-semibold capitalize">{x}</span><input type={x==='price'?'number':'text'} value={form[x]} onChange={e=>setForm({...form,[x]:e.target.value})} className="field" required/></label>)}<label className="md:col-span-2"><span className="mb-2 block text-sm font-semibold">Description</span><textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="field" rows="3"/></label><button disabled={!file||isLoading} className="primary-btn md:col-span-2">{isLoading?'Uploading…':'Publish handout'}</button></form>
}
export default HandoutUploader
