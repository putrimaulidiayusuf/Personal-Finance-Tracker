
import TransactionItem from './TransactionItem';
import EmptyState from './EmptyState';
export default function TransactionList({items,...props}){
if(!items.length)return <EmptyState/>;
return <table><thead><tr><th>Nama</th><th>Tanggal</th><th>Kategori</th><th>Jenis</th><th>Nominal</th><th>Aksi</th></tr></thead>
<tbody>{items.map(i=><TransactionItem key={i.id} item={i} {...props}/>)}</tbody></table>
}
