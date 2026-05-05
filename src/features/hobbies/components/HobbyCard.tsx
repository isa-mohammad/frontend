import React, { memo } from 'react';
import { Pencil, Trash2, Clock } from 'lucide-react';
import type { Hobby } from '../../../services/hobby.service';

interface HobbyCardProps {
  hobby: Hobby;
  onEdit: (hobby: Hobby) => void;
  onDelete: (id: string) => void;
}

const HobbyCard: React.FC<HobbyCardProps> = memo(({ hobby, onEdit, onDelete }) => {
  return (
    <div className="group bg-slate-800/40 border border-slate-700/50 hover:border-primary-500/50 p-6 rounded-2xl backdrop-blur-sm transition-all hover:shadow-2xl hover:shadow-primary-500/10 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors">
          {hobby.name}
        </h3>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(hobby)}
            className="p-2 bg-slate-700/50 hover:bg-primary-500/20 text-slate-300 hover:text-primary-400 rounded-lg transition-colors"
            title="Edit"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(hobby._id)}
            className="p-2 bg-slate-700/50 hover:bg-red-500/20 text-slate-300 hover:text-red-400 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      <p className="text-slate-400 text-sm line-clamp-3 mb-6 flex-grow">
        {hobby.description}
      </p>
      <div className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-wider font-bold text-slate-500 border-t border-slate-700/50 pt-4">
        <Clock className="w-3 h-3" />
        Created {new Date(hobby.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
});

HobbyCard.displayName = 'HobbyCard';

export default HobbyCard;
