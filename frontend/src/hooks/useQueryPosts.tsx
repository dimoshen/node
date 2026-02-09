import {useQuery} from "@tanstack/react-query";
import {getPosts} from "@/lib/api.ts";
import {Post} from "@/types.ts";

export const useQueryPosts = () => useQuery<Post[], Error>({
    queryKey: ['posts'],
    queryFn: () => getPosts()
});
