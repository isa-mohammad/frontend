import apiClient from './apiClient';

export interface Food {
  _id: string;
  item: string;
  quantity: number;
  user: string;
  createdAt: string;
  updatedAt: string;
}

export const getFoods = async (): Promise<Food[]> => {
  const response = await apiClient.get<{ success: boolean, data: Food[] }>('/foods');
  return response.data.data;
};

export const createFood = async (food: { item: string; quantity: number }): Promise<Food> => {
  const response = await apiClient.post<{ success: boolean, data: Food }>('/foods', food);
  return response.data.data;
};

export const updateFood = async (id: string, food: { item: string; quantity: number }): Promise<Food> => {
  const response = await apiClient.put<{ success: boolean, data: Food }>(`/foods/${id}`, food);
  return response.data.data;
};

export const deleteFood = async (id: string): Promise<Food> => {
  const response = await apiClient.delete<{ success: boolean, data: Food }>(`/foods/${id}`);
  return response.data.data;
};
