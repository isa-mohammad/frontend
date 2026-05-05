import React, { useState, useMemo, useCallback } from 'react';
import { useFoods, useCreateFood, useUpdateFood, useDeleteFood } from '../hooks/useFoods';
import { Plus, Loader2, UtensilsCrossed } from 'lucide-react';
import type { Food } from '../services/food.service';
import Modal from '../components/common/Modal';
import FoodCard from '../features/food/components/FoodCard';
import FoodForm from '../features/food/components/FoodForm';
import ScrollProgress from '../components/common/ScrollProgress';
import Dialog from '../components/common/Dialog';

const FavoriteFood = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFoodId, setEditingFoodId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deletingFoodId, setDeletingFoodId] = useState<string | null>(null);

  const handleDeleteClick = useCallback((id: string) => {
    setDeletingFoodId(id);
    setIsDialogOpen(true);
  }, []);

  const handleDialogClose = useCallback(() => {
    setIsDialogOpen(false);
    setDeletingFoodId(null);
  }, []);

  const { data: foods, isLoading, isError } = useFoods();
  const createFoodMutation = useCreateFood();
  const updateFoodMutation = useUpdateFood();
  const deleteFoodMutation = useDeleteFood();

  const editingFood = useMemo(() => 
    editingFoodId ? foods?.find(f => f._id === editingFoodId) : null
  , [editingFoodId, foods]);

  const handleOpenModal = useCallback((food: Food | null = null) => {
    setEditingFoodId(food?._id || null);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingFoodId(null);
  }, []);

  const handleFormSubmit = useCallback((formData: { item: string; quantity: number }) => {
    if (editingFood) {
      updateFoodMutation.mutate(
        { id: editingFood._id, food: formData },
        { onSuccess: handleCloseModal }
      );
    } else {
      createFoodMutation.mutate(formData, { onSuccess: handleCloseModal });
    }
  },[createFoodMutation, updateFoodMutation, handleCloseModal]);

  const handleConfirmDelete = useCallback(() => {
    if (deletingFoodId) {
      deleteFoodMutation.mutate(deletingFoodId, {
        onSuccess: handleDialogClose,
      });
    }
  }, [deletingFoodId, deleteFoodMutation, handleDialogClose]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ScrollProgress />
      
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2 tracking-tight">
            Favorite Foods <UtensilsCrossed className="w-6 h-6 text-orange-500" />
          </h1>
          <p className="text-slate-400 mt-1 max-w-md">Keep track of your favorite meals and cravings.</p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-white px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-600/20 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-5 h-5" />
          Add Food Item
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
          <p className="text-slate-500 animate-pulse font-medium">Loading your pantry...</p>
        </div>
      ) : isError ? (
        <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-slate-800">
          <p className="text-red-400 text-lg mb-4 font-medium">Failed to load food list.</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-xl transition-colors border border-slate-700"
          >
            Retry
          </button>
        </div>
      ) : !foods || foods.length === 0 ? (
        <div className="bg-slate-900/30 border-2 border-dashed border-slate-800 rounded-[2rem] py-24 text-center">
          <div className="bg-slate-800/50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <UtensilsCrossed className="w-8 h-8 text-slate-600" />
          </div>
          <p className="text-slate-400 text-lg mb-2">Your favorite food list is empty.</p>
          <button
            onClick={() => handleOpenModal()}
            className="text-orange-400 hover:text-orange-300 font-semibold underline underline-offset-4 decoration-2"
          >
            Start by adding your first meal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foods.map((food: Food) => (
            <FoodCard
              key={food._id}
              food={food}
              onEdit={handleOpenModal}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      )}
      
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingFood ? 'Edit Food Item' : 'Add New Food Item'}
        maxWidth="max-w-[30rem]"
      >
        <FoodForm
          food={editingFood || null}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseModal}
          isPending={createFoodMutation.isPending || updateFoodMutation.isPending}
        />
          </Modal>
          {/* Delete Confirmation Dialog */}
          <Dialog
            isOpen={isDialogOpen}
            onClose={handleDialogClose}
          >
            <div className="text-center">
              <div className="bg-red-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <UtensilsCrossed className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Delete Food Item?</h3>
              <p className="text-slate-400 mb-8">
                Are you sure you want to delete this food item? This action cannot be undone.
              </p>
              
              <div className="flex gap-3">
                <button
                  onClick={handleDialogClose}
                  className="flex-1 px-4 py-2.5 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-800 transition-all font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  disabled={deleteFoodMutation.isPending}
                  className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white rounded-xl transition-all font-bold flex items-center justify-center gap-2"
                >
                  {deleteFoodMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                  Delete
                </button>
              </div>
            </div>
          </Dialog>
    </div>
  );
};

export default FavoriteFood;