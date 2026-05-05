import React, { useState, useEffect, memo } from 'react';
import { Loader2 } from 'lucide-react';
import type { Hobby } from '../../../services/hobby.service';

interface HobbyFormProps {
  hobby?: Hobby | null;
  onSubmit: (data: { name: string; description: string }) => void;
  onCancel: () => void;
  isPending: boolean;
}

const HobbyForm: React.FC<HobbyFormProps> = memo(({ hobby, onSubmit, onCancel, isPending }) => {
  const [formData, setFormData] = useState({ name: '', description: '' });

  useEffect(() => {
    if (hobby) {
      setFormData({ name: hobby.name, description: hobby.description });
    } else {
      setFormData({ name: '', description: '' });
    }
  }, [hobby]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Hobby Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary-500 outline-none"
          placeholder="e.g. Photography"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-white focus:ring-2 focus:ring-primary-500 outline-none h-32 resize-none"
          placeholder="Tell us more about it..."
          required
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-6 py-3 border border-slate-600 text-slate-300 font-bold rounded-xl hover:bg-slate-700 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="flex-1 px-6 py-3 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-600/20"
        >
          {isPending ? (
            <Loader2 className="w-5 h-5 animate-spin mx-auto" />
          ) : (
            hobby ? 'Save Changes' : 'Create Hobby'
          )}
        </button>
      </div>
    </form>
  );
});

export default HobbyForm;
