"use client";

import { useState } from "react";
import { Product } from "@/types";

interface ProductFormProps {
  onSubmit: (product: Omit<Product, "id">) => void;
  onCancel: () => void;
  initialProduct?: Product;
}

export default function ProductForm({
  onSubmit,
  onCancel,
  initialProduct,
}: ProductFormProps) {
  const [name, setName] = useState(initialProduct?.name || "");
  const [nameAr, setNameAr] = useState(initialProduct?.nameAr || "");
  const [pricePerKilo, setPricePerKilo] = useState(
    initialProduct?.pricePerKilo?.toString() || ""
  );
  const [description, setDescription] = useState(
    initialProduct?.description || ""
  );
  const [descriptionAr, setDescriptionAr] = useState(
    initialProduct?.descriptionAr || ""
  );
  const [image, setImage] = useState(initialProduct?.image || "");
  const [category, setCategory] = useState(initialProduct?.category || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !pricePerKilo) return;

    onSubmit({
      name: name.trim(),
      nameAr: nameAr.trim(),
      pricePerKilo: parseFloat(pricePerKilo),
      description: description.trim(),
      descriptionAr: descriptionAr.trim(),
      image: image.trim(),
      category: category.trim(),
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">
          {initialProduct ? "Edit Product" : "Add New Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Product Name (English) *
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Beef Steak"
              required
            />
          </div>

          <div>
            <label
              htmlFor="nameAr"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Product Name (Arabic) *
            </label>
            <input
              type="text"
              id="nameAr"
              value={nameAr}
              onChange={(e) => setNameAr(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., لحم البقر"
              required
            />
          </div>

          <div>
            <label
              htmlFor="pricePerKilo"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Price per Kilo (SAR) *
            </label>
            <input
              type="number"
              id="pricePerKilo"
              value={pricePerKilo}
              onChange={(e) => setPricePerKilo(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Description (English)
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Premium cut, fresh"
              rows={2}
            />
          </div>

          <div>
            <label
              htmlFor="descriptionAr"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Description (Arabic)
            </label>
            <textarea
              id="descriptionAr"
              value={descriptionAr}
              onChange={(e) => setDescriptionAr(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., قطع ممتازة، طازجة"
              rows={2}
            />
          </div>

          <div>
            <label
              htmlFor="image"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Image URL
            </label>
            <input
              type="url"
              id="image"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Category
            </label>
            <input
              type="text"
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Beef, Lamb, Chicken"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {initialProduct ? "Update" : "Add"} Product
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
