import { useState, useEffect } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import "./index.css";

function App() {

  const [products, setProducts] = useState(() => {
    try {
      const data = localStorage.getItem("products");
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => setProducts((prev) => [...prev, product]);
  const deleteProduct = (code) =>
    setProducts((prev) => prev.filter((p) => p.code !== code));
  const updateProduct = (updated) =>
    setProducts((prev) => prev.map((p) => (p.code === updated.code ? updated : p)));

  return (
    <div className="container">
      <h2>Agregar Nuevo Producto</h2>
      <ProductForm onAdd={addProduct} />
      <h3>Lista de Productos ({products.length})</h3>
      <ProductTable products={products} onDelete={deleteProduct} onUpdate={updateProduct} />
    </div>
  );
}

export default App;
