
import {useState} from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import Header from '../components/Header';
import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import SearchBar from '../components/SearchBar';
import TransactionList from '../components/TransactionList';

export default function Dashboard(){
const [transactions,setTransactions]=useLocalStorage('transactions',[]);
const [editing,setEditing]=useState(null);
const [search,setSearch]=useState(''); const [filter,setFilter]=useState('Semua'); const [sort,setSort]=useState('Terbaru');

const save=(data)=>{
setTransactions(prev=>{
const ex=prev.find(x=>x.id===data.id);
return ex?prev.map(x=>x.id===data.id?data:x):[data,...prev];
}); setEditing(null);
};
const del=id=>{ if(confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) setTransactions(transactions.filter(x=>x.id!==id)); };

let data=transactions.filter(x=>(x.name+x.category).toLowerCase().includes(search.toLowerCase()));
if(filter!=='Semua') data=data.filter(x=>x.type===filter);
if(sort==='Terlama') data.sort((a,b)=>new Date(a.date)-new Date(b.date));
if(sort==='Terbaru') data.sort((a,b)=>new Date(b.date)-new Date(a.date));
if(sort==='Nominal Terbesar') data.sort((a,b)=>b.amount-a.amount);
if(sort==='Nominal Terkecil') data.sort((a,b)=>a.amount-b.amount);

return <div className='container'>
<Header/>
<SummaryCards t={transactions}/>
<TransactionForm onSave={save} editing={editing}/>
<SearchBar {...{search,setSearch,filter,setFilter,sort,setSort}}/>
<TransactionList items={data} onEdit={setEditing} onDelete={del}/>
</div>
}
