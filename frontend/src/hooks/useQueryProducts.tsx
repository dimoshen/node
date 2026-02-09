import { useQuery } from "@tanstack/react-query";
import { Product } from "@/types.ts";
import { getProducts } from "@/lib/api.ts";

export const useQueryProducts = () => useQuery<Product[], Error> ({
  queryKey: ['users'],
  queryFn: () => getProducts()
});
