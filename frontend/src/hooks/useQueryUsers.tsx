import { useQuery } from "@tanstack/react-query";
import { User } from "@/types.ts";
import { getUsers } from "@/lib/api.ts";

export const useQueryUsers = () => useQuery<User[], Error> ({
  queryKey: ['users'],
  queryFn: () => getUsers()
});
