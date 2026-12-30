import { createBrowserRouter } from "react-router-dom";
import ErrorPage from "../ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import Root from "../layouts/Root";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import Allitems from "../Pages/Allitems/Allitems";
import PrivateRoutes from "./PrivateRoutes";
import AddItems from "../Pages/AddItems/AddItems";
import MyItem from "../Pages/MyItem/MyItem";
import ItemDetails from "../Pages/ItemDetails/ItemDetails";
import UpdateItem from "../Pages/UpdateItem/UpdateItem";
import CraftItems from "../components/CraftItems/CraftItems";
import { apiFetch } from "../lib/api";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
        loader: () => apiFetch("/items"),
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/allItems",
        element: <Allitems></Allitems>,
        loader: () => apiFetch("/items"),
      },
      {
        path: "/craftItems",
        element: <CraftItems></CraftItems>,
      },
      {
        path: "/ItemDetails/:id",
        element: (
          <PrivateRoutes>
            <ItemDetails></ItemDetails>
          </PrivateRoutes>
        ),
        loader: ({ params }) =>
          apiFetch(`/items/${params.id}`),
      },
      {
        path: "/addItem",
        element: (
          <PrivateRoutes>
            <AddItems></AddItems>
          </PrivateRoutes>
        ),
      },
      {
        path: "/myItem",
        element: (
          <PrivateRoutes>
            <MyItem></MyItem>
          </PrivateRoutes>
        ),
      },
      {
        path: "/updateItem/:id",
        element: (
          <PrivateRoutes>
            <UpdateItem></UpdateItem>
          </PrivateRoutes>
        ),
        loader: ({ params }) =>
          apiFetch(`/items/${params.id}`),
      },
    ],
  },
]);

export default router;
