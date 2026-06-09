
import {formatRupiah} from '../utils/formatter';
export default function TransactionItem({item,onEdit,onDelete}){
return <tr><td>{item.name}</td><td>{item.date}</td><td>{item.category}</td><td>{item.type}</td><td>{formatRupiah(item.amount)}</td>
<td><button onClick={()=>onEdit(item)}>Edit</button><button onClick={()=>onDelete(item.id)}>Hapus</button></td></tr>}
