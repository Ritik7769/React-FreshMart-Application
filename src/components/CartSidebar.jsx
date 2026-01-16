import { X, Plus, Minus, Trash2 } from "lucide-react";

const CartSidebar = ({
  cart,
  onClose,
  updateQuantity,
  removeFromCart,
  subtotal,
  tax,
  deliveryFee,
  total,
}) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50"
      onClick={onClose}
    >
      {/* SIDEBAR */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-2xl overflow-y-auto"
      >
        <div className="p-5">
          
          {/* HEADER */}
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-bold">Your Cart</h2>
            <button onClick={onClose}>
              <X />
            </button>
          </div>

          {/* EMPTY CART */}
          {cart.length === 0 && (
            <p className="text-center text-gray-500 mt-10">
              Your cart is empty
            </p>
          )}

          {/* CART ITEMS */}
          {cart.length > 0 && (
            <>
              <div className="space-y-4 mb-6">
                {cart.map(item => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
                  >
                    <div className="text-3xl">{item.image}</div>

                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-500">
                        ${item.price.toFixed(2)} / {item.unit}
                      </p>
                    </div>

                    {/* QUANTITY CONTROLS */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="font-semibold w-6 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* REMOVE */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              {/* BILL SUMMARY */}
              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>
                    {deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>

                {subtotal < 50 && subtotal > 0 && (
                  <p className="text-xs text-green-600">
                    Add ${(50 - subtotal).toFixed(2)} more for free delivery
                  </p>
                )}

                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>Total</span>
                  <span className="text-green-600">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* CHECKOUT */}
              <button className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold">
                Proceed to Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;
