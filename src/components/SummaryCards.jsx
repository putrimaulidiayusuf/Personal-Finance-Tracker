
import {formatRupiah} from '../utils/formatter';
export default function SummaryCards({t}){
const income=t.filter(x=>x.type==='Income').reduce((a,b)=>a+Number(b.amount),0);
const expense=t.filter(x=>x.type==='Expense').reduce((a,b)=>a+Number(b.amount),0);
const balance=income-expense;
return <div className='cards'>
<div className='card'><h3>Saldo</h3><p>{formatRupiah(balance)}</p></div>
<div className='card'><h3>Pemasukan</h3><p>{formatRupiah(income)}</p></div>
<div className='card'><h3>Pengeluaran</h3><p>{formatRupiah(expense)}</p></div>
<div className='card'><h3>Transaksi</h3><p>{t.length}</p></div>
</div>}
