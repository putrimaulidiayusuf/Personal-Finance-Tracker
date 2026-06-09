
export default function SearchBar({search,setSearch,filter,setFilter,sort,setSort}){
return <div className='toolbar'>
<input placeholder='Cari...' value={search} onChange={e=>setSearch(e.target.value)}/>
<select value={filter} onChange={e=>setFilter(e.target.value)}><option>Semua</option><option>Income</option><option>Expense</option></select>
<select value={sort} onChange={e=>setSort(e.target.value)}>
<option>Terbaru</option><option>Terlama</option><option>Nominal Terbesar</option><option>Nominal Terkecil</option></select>
</div>}
