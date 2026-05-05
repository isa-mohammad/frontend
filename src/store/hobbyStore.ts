import { create } from "zustand";
import { persist } from "zustand/middleware";

type ViewMode = 'grid' | 'list';

interface HobbyState {
  // Filtering & Search
  search: string;
  setSearch: (search: string) => void;
  
  // Pagination
  page: number;
  limit: number;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  
  // UI State
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  
  // Selection
  selectedHobbyIds: string[];
  toggleSelection: (id: string) => void;
  clearSelection: () => void;
  
  // Modal Management
  isModalOpen: boolean;
  editingHobbyId: string | null;
  openModal: (id?: string) => void;
  closeModal: () => void;
  
  // Reset
  resetFilters: () => void;
}

const initialState = {
  search: '',
  page: 1,
  limit: 10,
  viewMode: 'grid' as ViewMode,
  selectedHobbyIds: [],
  isModalOpen: false,
  editingHobbyId: null,
};

export const useHobbyStore = create<HobbyState>()(
  persist(
    (set) => ({
      ...initialState,

      setSearch: (search) => set({ search, page: 1 }), // Reset to page 1 on search
      
      setPage: (page) => set({ page }),
      
      setLimit: (limit) => set({ limit, page: 1 }),
      
      setViewMode: (viewMode) => set({ viewMode }),
      
      toggleSelection: (id) => set((state) => ({
        selectedHobbyIds: state.selectedHobbyIds.includes(id)
          ? state.selectedHobbyIds.filter(itemId => itemId !== id)
          : [...state.selectedHobbyIds, id]
      })),
      
      clearSelection: () => set({ selectedHobbyIds: [] }),
      
      openModal: (id) => set({ isModalOpen: true, editingHobbyId: id ?? null }),
      
      closeModal: () => set({ isModalOpen: false, editingHobbyId: null }),
      
      resetFilters: () => set({ 
        search: initialState.search,
        page: initialState.page,
        limit: initialState.limit
      }),
    }),
    {
      name: 'hobby-storage',
      // Only persist certain fields to avoid modal state or selection being stuck
      partialize: (state) => ({ 
        search: state.search,
        viewMode: state.viewMode,
        limit: state.limit 
      }),
    }
  )
);