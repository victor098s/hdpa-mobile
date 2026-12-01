import { Platform } from 'react-native';

// Todas as plataformas usam a mesma API hospedada remotamente.
const DEFAULT_HOST = Platform.OS === 'android' ? 'https://projeto-hdpa-2.onrender.com' : 'https://projeto-hdpa-2.onrender.com';
export const API_BASE_URL = DEFAULT_HOST;

// Centraliza os caminhos usados pelas requisições para evitar URLs duplicadas nas telas.
export const ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/auth/login`,
  POR_VEST: `${API_BASE_URL}/porVest`,
  SELECT_VIEW: `${API_BASE_URL}/selectView`,
};
