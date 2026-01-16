import { Plus } from "lucide-react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      
      <div className="h-32 flex items-center justify-center text-5xl bg-green-50">
        {product.image}
      </div>

      <div className="p-4">
        <h3 className="font-semibold truncate">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="font-bold text-green-600">
            ${product.price.toFixed(2)}
            <span className="text-xs text-gray-500">/{product.unit}</span>
          </span>

          <button
            onClick={() => addToCart(product)}
            className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
