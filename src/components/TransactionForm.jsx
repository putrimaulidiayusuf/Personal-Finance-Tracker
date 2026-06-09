
import {useState,useEffect} from 'react';
export default function TransactionForm({onSave,editing}){
const [f,setF]=useState({name:'',amount:'',category:'',date:'',type:'Income'});
useEffect(()=>{if(editing)setF(editing)},[editing]);
const submit=e=>{e.preventDefault(); if(!f.name||!f.amount||f.amount<1||!f.category||!f.date)return alert('Lengkapi data'); onSave({...f,id:f.id||Date.now()}); setF({name:'',amount:'',category:'',date:'',type:'Income'})};
return <form onSubmit={submit} className='form'>
<input placeholder='Nama' value={f.name} onChange={e=>setF({...f,name:e.target.value})}/>
<input type='number' placeholder='Nominal' value={f.amount} onChange={e=>setF({...f,amount:e.target.value})}/>
<input placeholder='Kategori' value={f.category} onChange={e=>setF({...f,category:e.target.value})}/>
<input type='date' value={f.date} onChange={e=>setF({...f,date:e.target.value})}/>
<select value={f.type} onChange={e=>setF({...f,type:e.target.value})}><option>Income</option><option>Expense</option></select>
<button>Simpan</button>
</form>}
