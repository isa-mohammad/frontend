import apiClient from './apiClient';

export interface Hobby {
  _id: string;
  name: string;
  description: string;
  user: string;
  createdAt: string;
  updatedAt: string;
}

export interface HobbyResponse {
  success: boolean;
  data: Hobby[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export const getHobbies = async (page: number, limit: number, search?: string): Promise<HobbyResponse> => {
  const response = await apiClient.get<HobbyResponse>('/hobbies', {
    params: { page, limit, ...(search && { search }) }
  });
  return response.data;
};

export const createHobby = async (hobby: { name: string; description: string }): Promise<Hobby> => {
  const response = await apiClient.post<Hobby>('/hobbies', hobby);
  return response.data;
};

export const updateHobby = async (id: string, hobby: { name: string; description: string }): Promise<Hobby> => {
  const response = await apiClient.put<Hobby>(`/hobbies/${id}`, hobby);
  return response.data;
};

export const deleteHobby = async (id: string): Promise<Hobby> => {
  const response = await apiClient.delete(`/hobbies/${id}`);
  return response.data;
};
