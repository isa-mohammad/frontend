import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getFoods, createFood, updateFood, deleteFood, type Food } from '../services/food.service';

export const useFoods = () => {
  return useQuery({
    queryKey: ['foods'],
    queryFn: getFoods,
  });
};

export const useCreateFood = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createFood,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foods'] });
    },
  });
};

export const useUpdateFood = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, food }: { id: string; food: { item: string; quantity: number } }) =>
      updateFood(id, food),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foods'] });
    },
  });
};

export const useDeleteFood = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteFood,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foods'] });
    },
  });
};
