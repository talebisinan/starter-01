import { createBrowserRouter, RouterProvider } from "react-router";
import PokemonList from "./Pokemons/List";
import PokemonDetail from "./Pokemons/Detail";

const router = createBrowserRouter([
  {
    path: "/",
    Component: PokemonList,
  },
  {
    path: "/pokemon/:name",
    Component: PokemonDetail,
  },
  {
    path: "*",
    Component: () => <div>Not Found</div>,
  },
]);

const Router = () => <RouterProvider router={router} />;

export default Router;
