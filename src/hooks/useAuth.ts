import { useMutation } from '@tanstack/react-query';
import { login, register } from '../services/auth.service';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setAuth(data.user || { id: 'temp', name: 'User', email: '', role: 'user' }, data.token);
      navigate('/');
    },
  });
};

export const useRegister = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      setAuth(data.user || { id: 'temp', name: 'User', email: '', role: 'user' }, data.token);
      navigate('/');
    },
  });
};
