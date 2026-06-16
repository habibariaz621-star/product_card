import ProductCard from "./components/ProductCard";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 800,
      category: "Electronics",
      stock: 10,
    },
    {
      id: 2,
      name: "Headphones",
      price: 50,
      category: "Electronics",
      stock: 0,
    },
    {
      id: 3,
      name: "Shoes",
      price: 75,
      category: "Fashion",
      stock: 5,
    },
    {
      id: 4,
      name: "Watch",
      price: 120,
      category: "Accessories",
      stock: 0,
    },
    {
      id: 5,
      name: "Backpack",
      price: 40,
      category: "Bags",
      stock: 8,
    },
  ];

  return (
    <div>
      <h1>Product List</h1>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          category={product.category}
          stock={product.stock}
        />
      ))}
    </div>
  );
}

export default App;