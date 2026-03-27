import { queryOptions, useQuery } from "@tanstack/react-query";
import { pokemonService, type ListParams } from "./service";

export const pokemonKeys = {
  list: (params: unknown[]) => ["pokemon_list", ...params],
  detail: (params: unknown[]) => ["pokemon_detail", ...params],
  infiniteList: (limit: number) => ["pokemon_infinite_list", limit],
};

export const listOptions = (params?: ListParams) =>
  queryOptions({
    queryKey: pokemonKeys.list([params]),
    queryFn: ({ signal }) => pokemonService.getList(params, signal),
  });

export const detailOptions = (name: string) =>
  queryOptions({
    queryKey: pokemonKeys.detail([name]),
    queryFn: ({ signal }) => pokemonService.getDetail(name, signal),
  });

export const usePokemonListQuery = (params?: ListParams) =>
  useQuery({
    queryKey: pokemonKeys.list([params]),
    queryFn: ({ signal }) => pokemonService.getList(params, signal),
  });

export const usePokemonDetailQuery = (name: string) =>
  useQuery(detailOptions(name));
