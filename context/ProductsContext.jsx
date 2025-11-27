import React, { createContext, useState, useContext } from "react";

const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [productos, setProductos] = useState([]);

  function agregarProducto(codigo) {
    const nuevo = {
      id: Date.now(),
      codigo,
      nombre: "Producto sin nombre",
    };
    setProductos([...productos, nuevo]);
  }

  return (
    <ProductsContext.Provider value={{ productos, agregarProducto }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}
