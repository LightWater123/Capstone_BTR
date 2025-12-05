import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * A modal to activate or update predictive maintenance settings.
 *
 * @param {object} props
 * @param {boolean} props.isOpen - Whether the modal is open.
 * @param {function} props.onClose - Function to close the modal.
 * @param {function} props.onSubmit - Async function to handle form submission. (Takes formData)
 * @param {object | null} props.selectedEquipment - The equipment used to populate the form and show the title.
 */
export default function PredictiveMaintenanceModal({
  isOpen,
  onClose,
  onSubmit,
  selectedEquipment,
}) {
  const [formData, setFormData] = useState({
    last_repair_date: '',
  });

  useEffect(() => {
    if (isOpen && selectedEquipment) {
      setFormData({
        last_repair_date: selectedEquipment.last_repair_date ? selectedEquipment.last_repair_date.split('T')[0] : '',
      });
    } else if (!isOpen) {
      setFormData({
        last_repair_date: '',
      });
    }
  }, [isOpen, selectedEquipment]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-2xl shadow-lg border border-collapse relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-2xl leading-none"
          aria-label="Close"
        >
          &times;
        </button>

        <h2 className="text-xl font-bold text-gray-500 mb-2 border-b pb-3">
          Predictive Maintenance
        </h2>
        <p className="text-gray-600 mb-6">
          Setting maintenance schedule for:{' '}
          <strong className="text-black">
            {selectedEquipment?.article || 'Item'}
          </strong>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-black">
          <div className="grid grid-cols-1 gap-6 p-4 bg-gray-50 rounded-lg border">
            {/* Last Repair Date */}
            <div>
              <label
                htmlFor="last_repair_date"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Last Repair Date
              </label>
              <input
                id="last_repair_date"
                name="last_repair_date"
                type="date"
                value={formData.last_repair_date}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-black rounded bg-white placeholder-black text-black"
                required
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-end gap-4 pt-6">
            <Button
              type="submit"
              variant="ghost"
              className="relative inline-flex items-center text-sm font-medium px-3 py-1 bg-transparent border-none text-blue-900 hover:text-blue-950
            after:content-[''] after:absolute after:left-1/2 after:bottom-[-4px]
            after:h-[3px] after:w-0 after:bg-blue-950 after:rounded-full after:-translate-x-1/2
            after:transition-all after:duration-300 hover:after:w-full focus:outline-none"
            >
              Set Maintenance Schedule
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="relative inline-flex items-center text-sm font-medium px-3 py-1 bg-transparent border-none text-red-800 hover:text-red-900
            after:content-[''] after:absolute after:left-1/2 after:bottom-[-4px]
            after:h-[3px] after:w-0 after:bg-red-900 after:rounded-full after:-translate-x-1/2
            after:transition-all after:duration-300 hover:after:w-full focus:outline-none"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

