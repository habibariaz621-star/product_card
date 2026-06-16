function ProductCard({ name, price, category, stock }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "8px",
      }}
    >
      <h2>{name}</h2>
      <p>Price: ${price}</p>
      <p>Category: {category}</p>

      {stock === 0 && (
        <span
          style={{
            backgroundColor: "red",
            color: "white",
            padding: "5px 10px",
            borderRadius: "5px",
          }}
        >
          Out of Stock
        </span>
      )}
    </div>
  );
}

export default ProductCard;