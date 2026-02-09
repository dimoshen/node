import api from "./axios";
import {Product, User, Post} from '@/types';

export const getProducts = async (): Promise<Product[]> => {
  const res = await api.get<Product[]>("/products");

  return res.data;
};


export const getUsers = async (): Promise<User[]> => {
  const res = await api.get<User[]>("/users");

  return res.data;
};

export const getPosts = async (): Promise<Post[]> => {
  const res = await api.get<Post[]>("/posts");

  return res.data;
};
