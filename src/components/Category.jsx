function Category({expenses,category,setCategory}){
    return(
        <div>
            <select value={category} onChange={(e)=>(setCategory(e.target.value))} id="">
                <option value="All">All</option>
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
            </select>
        </div>
    )
}
export default Category;