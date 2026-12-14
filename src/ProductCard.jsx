function ProductCard({name, price, instock}){
    return (
        <div className = "product-card">
            <h3>{name}</h3>
            <p>Price: ₹{price.toFixed(2)}</p>

            <span className = {instock ? "in-stock" : "out-of-stock"}>
            {instock ? "In stock" : "Out of stock"}
            </span>

        </div>
    );
}
export default ProductCard;