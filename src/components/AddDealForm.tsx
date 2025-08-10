"use client";

import type { DealFormData, FormData } from "@/types";
import { sanitizeFormData, validateDealForm } from "@/utils/validation";
import React, { KeyboardEvent, useState } from "react";

interface AddDealFormProps {
  onSubmit: (dealData: DealFormData) => void;
  onClose: () => void;
}

export const AddDealForm: React.FC<AddDealFormProps> = ({
  onSubmit,
  onClose,
}) => {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    company: "",
    value: "",
    contact: "",
  });
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = (): void => {
    const validation = validateDealForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors.map((err) => err.message));
      return;
    }

    const sanitizedData = sanitizeFormData(formData);
    onSubmit(sanitizedData);
    setFormData({ title: "", company: "", value: "", contact: "" });
    setErrors([]);
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      handleSubmit();
    }
    if (e.key === "Escape") {
      onClose();
    }
  };

  const handleInputChange =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors.length > 0) {
        setErrors([]);
      }
    };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-deal-title"
    >
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl transform animate-bounce-in">
        <h3
          id="add-deal-title"
          className="text-2xl font-bold mb-6 text-gray-800"
        >
          Add New Deal
        </h3>

        {errors.length > 0 && (
          <div
            className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg"
            role="alert"
            aria-live="polite"
          >
            <ul className="text-sm text-red-600 space-y-1">
              {errors.map((error, index) => (
                <li key={index}>• {error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Deal Title *"
            value={formData.title}
            onChange={handleInputChange("title")}
            onKeyDown={handleKeyPress}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <input
            type="text"
            placeholder="Company Name *"
            value={formData.company}
            onChange={handleInputChange("company")}
            onKeyDown={handleKeyPress}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <input
            type="number"
            placeholder="Deal Value ($) *"
            value={formData.value}
            onChange={handleInputChange("value")}
            onKeyDown={handleKeyPress}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <input
            type="text"
            placeholder="Contact Person"
            value={formData.contact}
            onChange={handleInputChange("contact")}
            onKeyDown={handleKeyPress}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-semibold"
            >
              Add Deal
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
