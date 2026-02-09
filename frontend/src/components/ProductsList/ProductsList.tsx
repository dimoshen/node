import { FC } from "react";
import {useQueryProducts} from "@/hooks/useQueryProducts.tsx";
import {ProductCard} from "@/components/ProductCard";

export const ProductsList: FC = () => {
  const { isLoading, error, data } = useQueryProducts();

  if (isLoading) return 'Loading...';

  if (error) return 'An error has occurred: ' + error.message;

  return (
    <div>
      Products List
      {
        data?.map(({id, name, price}) => (
          <ProductCard
            key={id}
            name={name}
            price={price}
          />
      ))}
    </div>
  );
};