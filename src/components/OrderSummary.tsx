"use client";

import { SelectedProduct } from "@/types";
import { exportToExcel, exportToPDF } from "@/utils/export";

interface OrderSummaryProps {
  selectedProducts: SelectedProduct[];
  onBack: () => void;
}

export default function OrderSummary({
  selectedProducts,
  onBack,
}: OrderSummaryProps) {
  const totalAmount = selectedProducts.reduce(
    (sum, item) => sum + item.totalPrice,
    0
  );

  const handleExportExcel = () => {
    exportToExcel(selectedProducts, totalAmount);
  };

  const handleExportPDF = () => {
    exportToPDF(selectedProducts, totalAmount);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">
          ملخص الطلب
        </h2>
        <p className="text-gray-600 text-center text-lg">
          راجع المنتجات المحددة وقم بتصدير تفاصيل الطلب
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المنتج
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  السعر/كيلو
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الكيلوجرامات
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المجموع
                </th>
              </tr>
            </thead>
            <tbody className="bg-white/50 divide-y divide-gray-200">
              {selectedProducts.map((item, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {item.product.nameAr}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.product.name}
                      </div>
                      {item.product.descriptionAr && (
                        <div className="text-xs text-gray-500 mt-1">
                          {item.product.descriptionAr}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.product.pricePerKilo} ريال
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.kilos} كيلو
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.totalPrice.toFixed(2)} ريال
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-100">
              <tr>
                <td
                  colSpan={3}
                  className="px-4 py-4 text-right text-lg font-bold text-gray-800"
                >
                  المجموع الكلي:
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-lg font-bold text-gray-800">
                  {totalAmount.toFixed(2)} ريال
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onBack}
          className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-4 focus:ring-gray-200 font-semibold text-lg shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          ← العودة للاختيار
        </button>
        <button
          onClick={handleExportExcel}
          className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-200 font-semibold text-lg shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          تصدير إلى Excel
        </button>
        <button
          onClick={handleExportPDF}
          className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 font-semibold text-lg shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          تصدير إلى PDF
        </button>
      </div>
    </div>
  );
}
