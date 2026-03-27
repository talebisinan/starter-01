export interface ListParams {
  limit: number;
  offset: number;
}

export interface ListResponse {
  results: { id: string; name: string; url: string }[];
  total: number;
}

class PokemonService {
  private readonly baseUrl = "https://pokeapi.co/api/v2/pokemon";

  async getList(
    params?: ListParams,
    signal?: AbortSignal
  ): Promise<ListResponse> {
    const { limit = 20, offset = 0 } = params || {};
    const url = `${this.baseUrl}?limit=${limit}&offset=${offset}`;
    const response = await fetch(url, { signal });
    if (!response.ok) {
      const error = new Error(
        `Failed to fetch Pokémon list: ${response.status} ${response.statusText}`
      );
      console.error(error);
      throw error;
    }
    const data = await response.json();
    return {
      results: data.results.map((item: any) => ({
        id: item.url.split("/pokemon/")[1].replace("/", ""),
        name: item.name,
        url: item.url,
      })),
      total: data.count,
    };
  }

  async getDetail(name: string, signal?: AbortSignal): Promise<any> {
    const url = `${this.baseUrl}/${name}`;
    const response = await fetch(url, { signal });

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon with identifier: ${name}`);
    }
    return response.json();
  }
}
export const pokemonService = new PokemonService();
