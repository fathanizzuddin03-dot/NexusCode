import axios from 'axios';
import { appParams } from '@/lib/app-params';

const { appBaseUrl } = appParams;

export const axiosClient = axios.create({
  baseURL: appBaseUrl,
  withCredentials: true,
});
