import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getHobbies, createHobby, updateHobby, deleteHobby } from '../services/hobby.service';

export const useHobbies = (page: number, limit: number, search?: string | null) => {
  return useQuery({
    queryKey: ['hobbies', page, limit, search],
    queryFn: () => getHobbies(page, limit, search || ""),
  });
};

export const useCreateHobby = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createHobby,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hobbies'] });
    },
  });
};

export const useUpdateHobby = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, hobby }: { id: string; hobby: { name: string; description: string } }) => updateHobby(id, hobby),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hobbies'] });
    },
  });
};

export const useDeleteHobby = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteHobby,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hobbies'] });
    },
  });
};
