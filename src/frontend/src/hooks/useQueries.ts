import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, Novel, NovelId } from '../backend';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useGetMyNovels() {
  const { actor, isFetching } = useActor();

  return useQuery<Novel[]>({
    queryKey: ['myNovels'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyNovels();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveNovel() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ title, content, summary }: { title: string; content: string; summary: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveNovel(title, content, summary);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myNovels'] });
    },
  });
}

export function useDeleteNovel() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (novelId: NovelId) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteNovel(novelId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myNovels'] });
    },
  });
}

export function useGetNovel(novelId: NovelId | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Novel | null>({
    queryKey: ['novel', novelId?.toString()],
    queryFn: async () => {
      if (!actor || !novelId) return null;
      return actor.getNovel(novelId);
    },
    enabled: !!actor && !isFetching && novelId !== null,
  });
}
