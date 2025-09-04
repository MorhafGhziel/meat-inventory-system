"use client";

import { useState } from "react";
import Image from "next/image";
import { Product, SelectedProduct } from "@/types";

interface ProductGridProps {
  products: Product[];
  onContinue: (selectedProducts: SelectedProduct[]) => void;
}

export default function ProductGrid({
  products,
  onContinue,
}: ProductGridProps) {
  const [selectedProducts, setSelectedProducts] = useState<Map<string, number>>(
    new Map()
  );
  const [isProductSelected, setIsProductSelected] = useState<
    Map<string, boolean>
  >(new Map());

  const handleProductSelect = (productId: string, selected: boolean) => {
    const newSelected = new Map(isProductSelected);
    if (selected) {
      newSelected.set(productId, true);
      setSelectedProducts(new Map(selectedProducts.set(productId, 1)));
    } else {
      newSelected.delete(productId);
      const newProducts = new Map(selectedProducts);
      newProducts.delete(productId);
      setSelectedProducts(newProducts);
    }
    setIsProductSelected(newSelected);
  };

  const handleCardClick = (productId: string) => {
    const isSelected = isProductSelected.get(productId) || false;
    handleProductSelect(productId, !isSelected);
  };

  const handleKilosChange = (productId: string, kilos: number) => {
    if (kilos < 0.5) {
      const newSelected = new Map(selectedProducts);
      newSelected.delete(productId);
      setSelectedProducts(newSelected);
    } else {
      setSelectedProducts(new Map(selectedProducts.set(productId, kilos)));
    }
  };

  const handleContinue = () => {
    const selected: SelectedProduct[] = Array.from(
      selectedProducts.entries()
    ).map(([productId, kilos]) => {
      const product = products.find((p) => p.id === productId)!;
      return {
        product,
        kilos,
        totalPrice: product.pricePerKilo * kilos,
      };
    });

    onContinue(selected);
  };

  const totalAmount = Array.from(selectedProducts.entries()).reduce(
    (total, [productId, kilos]) => {
      const product = products.find((p) => p.id === productId);
      return total + (product ? product.pricePerKilo * kilos : 0);
    },
    0
  );

  const hasSelectedProducts = isProductSelected.size > 0;

  return (
    <div className="space-y-6">
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">
          اختر منتجات اللحوم
        </h2>
        <p className="text-gray-600 text-center text-lg">
          اضغط على أي منتج لتحديده، ثم أدخل الكيلوجرامات المطلوبة
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">لا توجد منتجات متاحة</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const kilos = selectedProducts.get(product.id) || 0;
              const isSelected = isProductSelected.get(product.id) || false;
              return (
                <div
                  key={product.id}
                  onClick={() => handleCardClick(product.id)}
                  className={`bg-gray-100 border rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer select-none h-fit flex flex-col ${
                    isSelected
                      ? "border-blue-500 ring-2 ring-blue-200 bg-blue-100 cursor-pointer"
                      : "border-gray-300 hover:border-gray-400 cursor-pointer"
                  }`}
                >
                  <div className="aspect-w-16 aspect-h-12 mb-4 relative">
                    <Image
                      src={product.image}
                      alt={product.nameAr}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover rounded-xl shadow-lg"
                    />
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-2 shadow-md">
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-2">
                      <h3 className="font-bold text-gray-900 text-xl">
                        {product.nameAr}
                      </h3>
                      <p className="text-sm text-gray-600">{product.name}</p>
                    </div>

                    <div className="bg-gray-100 border border-gray-200 rounded-lg p-3">
                      <p className="text-gray-800 font-bold text-lg text-center">
                        {product.pricePerKilo} ريال/كيلو
                      </p>
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      {product.descriptionAr}
                    </p>

                    {!isSelected && <div className="mt-4 h-"></div>}

                    {isSelected && (
                      <>
                        <div
                          className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-4"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex items-center justify-between">
                            <label
                              htmlFor={`kilos-${product.id}`}
                              className="text-sm font-medium text-gray-700"
                            >
                              الكيلوجرامات:
                            </label>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleKilosChange(product.id, kilos + 0.5)
                                }
                                className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center justify-center text-gray-700 font-bold cursor-pointer"
                              >
                                +
                              </button>
                              <input
                                type="number"
                                id={`kilos-${product.id}`}
                                value={kilos}
                                onChange={(e) =>
                                  handleKilosChange(
                                    product.id,
                                    parseFloat(e.target.value) || 0
                                  )
                                }
                                className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-black [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                min="0.5"
                                step="0.5"
                                placeholder="1"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  handleKilosChange(
                                    product.id,
                                    Math.max(0.5, kilos - 0.5)
                                  )
                                }
                                className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center justify-center text-gray-700 font-bold cursor-pointer"
                              >
                                -
                              </button>
                            </div>
                          </div>
                        </div>

                        {kilos >= 0.5 && (
                          <div className="bg-gray-100 border border-gray-200 rounded-lg p-3 mt-3">
                            <p className="text-gray-800 font-bold text-center text-lg">
                              المجموع:{" "}
                              {(product.pricePerKilo * kilos).toFixed(2)} ريال
                            </p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {hasSelectedProducts && (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <div className="text-center sm:text-right">
                  <p className="text-gray-800 font-bold text-xl">
                    {isProductSelected.size} منتج محدد
                  </p>
                  <p className="text-gray-700 text-lg font-semibold">
                    المجموع الكلي: {totalAmount.toFixed(2)} ريال
                  </p>
                </div>
                <button
                  onClick={handleContinue}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 font-semibold text-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  المتابعة إلى الملخص
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
