import ProductCard from "./ProductCard";

const ProductGrid = ({ products, addToCart }) => {
  if (products.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-10">
        No products found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
