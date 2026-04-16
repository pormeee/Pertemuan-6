import { useInfiniteQuery } from '@tanstack/react-query';
import { newsService, Category } from '../services/newsService';

type NewsPage = {
    articles: any[];
    totalResults: number;
};

type newsResponse = {
    articles: any[];
    totalResults: number;
};

export const useNews = (category: Category) => {
    return useInfiniteQuery<NewsPage, Error, NewsPage, [string, Category], number>({
        queryKey: ['news', category],
        queryFn: ({ pageParam = 1 }: { pageParam?: number }) =>
            newsService.getTopHeadlines(category, pageParam),
        getNextPageParam: (lastPage, allPages) => {
            const totalFetched = allPages.reduce((sum, p) => sum + p.articles.length, 0);
            if (totalFetched >= lastPage.totalResults) return undefined;
            return allPages.length + 1;
        },
        initialPageParam: 1,
        staleTime: 5 * 60 * 1000,
    });
};