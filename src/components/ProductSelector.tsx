"use client";

import { useState } from "react";
import { Product, SelectedProduct } from "@/types";

interface ProductSelectorProps {
  products: Product[];
  onContinue: (selectedProducts: SelectedProduct[]) => void;
}

export default function ProductSelector({
  products,
  onContinue,
}: ProductSelectorProps) {
  const [selectedProducts, setSelectedProducts] = useState<Map<string, number>>(
    new Map()
  );

  const handleQuantityChange = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      const newSelected = new Map(selectedProducts);
      newSelected.delete(productId);
      setSelectedProducts(newSelected);
    } else {
      setSelectedProducts(new Map(selectedProducts.set(productId, quantity)));
    }
  };

  const handleContinue = () => {
    const selected: SelectedProduct[] = Array.from(
      selectedProducts.entries()
    ).map(([productId, quantity]) => {
      const product = products.find((p) => p.id === productId)!;
      return {
        product,
        kilos: quantity,
        totalPrice: product.pricePerKilo * quantity,
      };
    });

    onContinue(selected);
  };

  const totalAmount = Array.from(selectedProducts.entries()).reduce(
    (total, [productId, quantity]) => {
      const product = products.find((p) => p.id === productId);
      return total + (product ? product.pricePerKilo * quantity : 0);
    },
    0
  );

  const hasSelectedProducts = selectedProducts.size > 0;

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h2 className="text-lg font-semibold text-blue-900 mb-2">
          Select Products & Quantities
        </h2>
        <p className="text-blue-700 text-sm">
          Choose the products and enter quantities for your customer order.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No products available.</p>
          <p className="text-sm">Add some products first to create an order.</p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {products.map((product) => {
              const quantity = selectedProducts.get(product.id) || 0;
              return (
                <div
                  key={product.id}
                  className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {product.name}
                      </h3>
                      <p className="text-green-600 font-medium">
                        ${product.pricePerKilo.toFixed(2)} per kilo
                      </p>
                      {product.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {product.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center space-x-3 ml-4">
                      <label
                        htmlFor={`quantity-${product.id}`}
                        className="text-sm font-medium text-gray-700"
                      >
                        Qty:
                      </label>
                      <input
                        type="number"
                        id={`quantity-${product.id}`}
                        value={quantity}
                        onChange={(e) =>
                          handleQuantityChange(
                            product.id,
                            parseInt(e.target.value) || 0
                          )
                        }
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                        min="0"
                        placeholder="0"
                      />
                      {quantity > 0 && (
                        <span className="text-sm font-medium text-gray-600">
                          = ${(product.pricePerKilo * quantity).toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {hasSelectedProducts && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-green-800 font-medium">
                    {selectedProducts.size} product
                    {selectedProducts.size !== 1 ? "s" : ""} selected
                  </p>
                  <p className="text-green-700 text-sm">
                    Total: ${totalAmount.toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={handleContinue}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 font-medium"
                >
                  Continue to Summary
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
