import React, { memo } from 'react';
import { Pencil, Trash2, Utensils } from 'lucide-react';
import type { Food } from '../../../services/food.service';

interface FoodCardProps {
  food: Food;
  onEdit: (food: Food) => void;
  onDelete: (id: string) => void;
}

const FoodCard: React.FC<FoodCardProps> = memo(({ food, onEdit, onDelete }) => {
  return (
    <div className="group bg-slate-800/40 border border-slate-700/50 hover:border-orange-500/50 p-6 rounded-2xl backdrop-blur-sm transition-all hover:shadow-2xl hover:shadow-orange-500/10 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400 group-hover:scale-110 transition-transform">
            <Utensils className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
            {food.item}
          </h3>
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(food)}
            className="p-2 bg-slate-700/50 hover:bg-orange-500/20 text-slate-300 hover:text-orange-400 rounded-lg transition-colors"
            title="Edit"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(food._id)}
            className="p-2 bg-slate-700/50 hover:bg-red-500/20 text-slate-300 hover:text-red-400 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-700/50">
        <span className="text-slate-500 text-sm font-medium">Quantity</span>
        <span className="px-3 py-1 bg-slate-900 rounded-full text-orange-400 font-bold border border-slate-700">
          {food.quantity}
        </span>
      </div>
    </div>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.food._id === nextProps.food._id &&
    prevProps.food.updatedAt === nextProps.food.updatedAt
  );
});

FoodCard.displayName = 'FoodCard';

export default FoodCard;
