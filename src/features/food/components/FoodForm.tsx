import React, { useState, useEffect } from 'react';
import { Loader2, Utensils } from 'lucide-react';
import type { Food } from '../../../services/food.service';

interface FoodFormProps {
  food: Food | null;
  onSubmit: (formData: { item: string; quantity: number }) => void;
  onCancel: () => void;
  isPending: boolean;
}

const FoodForm: React.FC<FoodFormProps> = ({ food, onSubmit, onCancel, isPending }) => {
  const [formData, setFormData] = useState({
    item: '',
    quantity: 1,
  });

  useEffect(() => {
    if (food) {
      setFormData({
        item: food.item,
        quantity: food.quantity,
      });
    }
  }, [food]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="item" className="block text-sm font-medium text-slate-400 mb-1.5">
            Food Item Name
          </label>
          <div className="relative">
            <Utensils className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              id="item"
              type="text"
              required
              value={formData.item}
              onChange={(e) => setFormData({ ...formData, item: e.target.value })}
              placeholder="e.g. Pepperoni Pizza"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
            />
          </div>
        </div>

        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-slate-400 mb-1.5">
            Quantity
          </label>
          <input
            id="quantity"
            type="number"
            min="1"
            required
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
          />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2.5 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-800 transition-all font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="flex-1 px-4 py-2.5 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-all font-bold flex items-center justify-center gap-2"
        >
          {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
          {food ? 'Update Food' : 'Add Food'}
        </button>
      </div>
    </form>
  );
};

export default FoodForm;
