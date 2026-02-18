import ProductList from "./components/ProductList";

function App() {
  const products = [
    { id: 1, name: "Laptop", price: 1200, inStock: true },
    { id: 2, name: "Headphones", price: 200, inStock: false },
    { id: 3, name: "Keyboard", price: 150, inStock: true },
    { id: 4, name: "Mouse", price: 50, inStock: false },
    { id: 5, name: "Monitor", price: 300, inStock: true },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Dashboard</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;
