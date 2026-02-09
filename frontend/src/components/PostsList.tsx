import { FC } from "react";
import { useQueryPosts } from "@/hooks/useQueryPosts.tsx";
import {PostCard} from "@/components/PostCard.tsx";

export const PostsList: FC = () => {
  const { isLoading, error, data } = useQueryPosts();

  if (isLoading) return 'Loading...';

  if (error) return 'An error has occurred: ' + error.message;

  return (
    <div className="max-w-screen-xl mx-auto p-5 sm:p-10 md:p-16">
      <div className="border-b mb-5 flex justify-between text-sm">
        <div className="text-indigo-600 flex items-center pb-2 pr-2 border-b-2 border-indigo-600 uppercase">
          <a href="#" className="font-semibold inline-block">Cooking Blog</a>
        </div>
        <a href="#">See All</a>
      </div>
        <div>
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>Error fetching data: {error}</p>
          ) : (
            <div className="mx-auto flex flex-wrap justify-center flex-center gap-5">
              {data?.map(({ id, title, content }) => (
                <PostCard
                  key={id}
                  title={title}
                  description={content}
                />
              ))}
            </div>
          )}
        </div>
    </div>
  )
};
