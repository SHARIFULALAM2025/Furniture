import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Product from "../Pages/Product";
import Error from "../ErrorPage/Error";
import Root from "../RootPage/Root";
import ProductDetails from "../Pages/ProductDetails";
import WishList from "../Pages/WishList";



const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    errorElement: Error,
    hydrateFallbackElement:<p>Loading..</p>,
    children: [
      {
        index: true,
        Component: Home,

      },
      {
        path: '/Product',
        Component: Product,
      },
      {
        path: '/ProductDetails/:id',
        Component: ProductDetails,
      },
      {
        path: '/WishList',
        Component: WishList,
      },
    ],
  },
])
export { router }