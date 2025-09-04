"use client";

import { useState } from "react";
import { SelectedProduct } from "@/types";
import ProductGrid from "@/components/ProductGrid";
import OrderSummary from "@/components/OrderSummary";
import { meatProducts } from "@/data/products";

type View = "selection" | "summary";

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("selection");
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>(
    []
  );

  const handleContinueToSummary = (selected: SelectedProduct[]) => {
    setSelectedProducts(selected);
    setCurrentView("summary");
  };

  const handleBackToSelection = () => {
    setCurrentView("selection");
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4 text-white">
            لحوم المعلم, حياكم
          </h1>
          <p className="text-white/90 text-xl font-medium">
            الكم اللحم والنا العضم
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <nav className="flex space-x-1 space-x-reverse bg-white/10 backdrop-blur-sm rounded-xl p-1 shadow-lg border border-white/20">
            <button
              onClick={() => setCurrentView("selection")}
              className={`px-8 py-3 rounded-lg text-lg font-medium transition-all duration-300 cursor-pointer ${
                currentView === "selection"
                  ? "bg-white text-gray-900 shadow-md"
                  : "text-white hover:bg-white/10"
              }`}
            >
              إنشاء طلب
            </button>
            <button
              onClick={() => setCurrentView("summary")}
              disabled={selectedProducts.length === 0}
              className={`px-8 py-3 rounded-lg text-lg font-medium transition-all duration-300 ${
                currentView === "summary"
                  ? "bg-white text-gray-900 shadow-md cursor-pointer"
                  : selectedProducts.length === 0
                  ? "text-white/50 cursor-not-allowed"
                  : "text-white hover:bg-white/10 cursor-pointer"
              }`}
            >
              ملخص الطلب
            </button>
          </nav>
        </div>

        <div className="bg-white/98 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-200">
          {currentView === "selection" && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900">
                  إنشاء طلب جديد
                </h2>
                <div className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold">
                  {meatProducts.length} منتج متاح
                </div>
              </div>
              <ProductGrid
                products={meatProducts}
                onContinue={handleContinueToSummary}
              />
            </div>
          )}

          {currentView === "summary" && selectedProducts.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900">ملخص الطلب</h2>
                <button
                  onClick={handleBackToSelection}
                  className="bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg transition-all duration-300"
                >
                  <span>← العودة للاختيار</span>
                </button>
              </div>
              <OrderSummary
                selectedProducts={selectedProducts}
                onBack={handleBackToSelection}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
