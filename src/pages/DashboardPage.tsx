import { useMemo, useCallback } from 'react';
import { useHobbies, useCreateHobby, useUpdateHobby, useDeleteHobby } from '../hooks/useHobbies';
import { Plus, Loader2, ChevronLeft, ChevronRight, Sparkles, Search, X } from 'lucide-react';
import type { Hobby } from '../services/hobby.service';
import Modal from '../components/common/Modal';
import HobbyCard from '../features/hobbies/components/HobbyCard';
import HobbyForm from '../features/hobbies/components/HobbyForm';
import ScrollProgress from '../components/common/ScrollProgress';
import { useHobbyStore } from '../store/hobbyStore';
import { useDebounce } from '../hooks/useDebounce';

const DashboardPage = () => {
  const {
    search,
    setSearch,
    page,
    setPage,
    limit,
    isModalOpen,
    editingHobbyId,
    openModal,
    closeModal,
    resetFilters
  } = useHobbyStore();

  const debouncedSearch = useDebounce<string>(search, 600);

  const { data, isLoading, isError, isFetching } = useHobbies(page, limit, debouncedSearch);
  
  const createHobbyMutation = useCreateHobby();
  const updateHobbyMutation = useUpdateHobby();
  const deleteHobbyMutation = useDeleteHobby();

  const hobbies = data?.data || [];

  const editingHobby = useMemo(() => 
    editingHobbyId ? hobbies.find(h => h._id === editingHobbyId) : null
  , [editingHobbyId, hobbies]);

  const handleOpenModal = useCallback((hobby: Hobby | null = null) => {
    openModal(hobby?._id);
  }, [openModal]);

  const handleFormSubmit = (formData: { name: string; description: string }) => {
    if (editingHobby) {
      updateHobbyMutation.mutate(
        { id: editingHobby._id, hobby: formData },
        { onSuccess: closeModal }
      );
    } else {
      createHobbyMutation.mutate(formData, { onSuccess: closeModal });
    }
  };

  const handleDelete = useCallback((id: string) => {
    if (window.confirm('Are you sure you want to delete this hobby?')) {
      deleteHobbyMutation.mutate(id);
    }
  }, [deleteHobbyMutation]);

  const handleScrollUp = useCallback(() => { 
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  },[])
  // Logic to determine what type of loading we are in
  const isInitialLoading = isLoading && !data;
  const isSearching = isFetching && search.length > 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ScrollProgress />
      {/* Header Section - STABLE (Always Mounted) */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2 tracking-tight">
            My Hobbies <Sparkles className="w-6 h-6 text-yellow-400" />
          </h1>
          <p className="text-slate-400 mt-1 max-w-md">Manage and track your personal interests.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${isSearching ? 'text-primary-400' : 'text-slate-500'}`} />
            <input
              type="text"
              placeholder="Search hobbies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl pl-10 pr-10 py-2.5 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {isSearching && <Loader2 className="w-3.5 h-3.5 text-primary-400 animate-spin" />}
              {search && !isSearching && (
                <button
                  onClick={() => setSearch('')}
                  className="p-0.5 hover:bg-slate-800 rounded-md transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-slate-500" />
                </button>
              )}
            </div>
          </div>

          <button
            onClick={() => handleOpenModal()}
            className="w-full sm:w-auto bg-primary-600 hover:bg-primary-500 text-white px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary-600/20 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Plus className="w-5 h-5" />
            Add New Hobby
          </button>
        </div>
      </div>

      {/* Main Content Area - DYNAMIC */}
      {isInitialLoading ? (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <Loader2 className="w-12 h-12 text-primary-500 animate-spin" />
          <p className="text-slate-500 animate-pulse font-medium">Initializing your dashboard...</p>
        </div>
      ) : isError ? (
        <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-slate-800">
          <p className="text-red-400 text-lg mb-4 font-medium">We hit a snag loading your hobbies.</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-xl transition-colors border border-slate-700"
          >
            Retry 
          </button>
        </div>
      ) : hobbies.length === 0 ? (
        <div className="bg-slate-900/30 border-2 border-dashed border-slate-800 rounded-[2rem] py-24 text-center">
          <div className="bg-slate-800/50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Search className="w-8 h-8 text-slate-600" />
          </div>
          <p className="text-slate-400 text-lg mb-2">
            {search ? `No results found for "${search}"` : "You haven't added any hobbies yet."}
          </p>
          <button
            onClick={() => search ? resetFilters() : handleOpenModal()}
            className="text-primary-400 hover:text-primary-300 font-semibold underline underline-offset-4 decoration-2"
          >
            {search ? 'Clear all filters' : 'Start by adding your first one'}
          </button>
        </div>
      ) : (
        <>
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity duration-300 ${isSearching ? 'opacity-50' : 'opacity-100'}`}>
            {hobbies.map((hobby: Hobby) => (
              <HobbyCard
                key={hobby._id}
                hobby={hobby}
                onEdit={handleOpenModal}
                onDelete={handleDelete}
              />
            ))}
          </div>

          <div className="flex justify-center items-center gap-6 pt-10">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 rounded-xl disabled:opacity-20 disabled:cursor-not-allowed hover:bg-slate-800 transition-all text-slate-300 font-medium"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            
            <div className="flex items-center gap-2">
              <span className="text-slate-500 text-sm">Page</span>
              <span className="bg-slate-800 px-3 py-1 rounded-lg text-primary-400 font-bold border border-slate-700/50">
                {page}
              </span>
              <span className="text-slate-500 text-sm">
                of {data?.pagination?.pages || 1}
              </span>
            </div>

            <button
              onClick={() => setPage(page + 1)}
              disabled={!data?.pagination || page >= data.pagination.pages}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 rounded-xl disabled:opacity-20 disabled:cursor-not-allowed hover:bg-slate-800 transition-all text-slate-300 font-medium"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}

      {/* Hobby Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingHobby ? 'Edit Hobby' : 'Add New Hobby'}
        maxWidth="max-w-[40rem]"
      >
        <HobbyForm
          hobby={editingHobby}
          onSubmit={handleFormSubmit}
          onCancel={closeModal}
          isPending={createHobbyMutation.isPending || updateHobbyMutation.isPending}
        />
      </Modal>
    </div>
  );
};

export default DashboardPage;


