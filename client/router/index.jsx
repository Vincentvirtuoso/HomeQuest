import { createBrowserRouter } from "react-router-dom";
import App from "../src/App";
import Home from "../src/pages/Home";
import PropertyLayout from "../src/layouts/PropertyLayout";
import FindProperties from "../src/pages/FindProperties";
import PropertyDetail from "../src/pages/PropertyDetail";
import Cart from "../src/pages/Cart";
import PropertyList from "../src/pages/PropertyList";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "property",
        element: <PropertyLayout />,
        children: [
          { index: true, element: <FindProperties /> },
          { path: ":id/details", element: <PropertyDetail /> },
          { path: "list", element: <PropertyList /> },
        ],
      },
      { path: "cart", element: <Cart /> },
    ],
  },
]);

export default Router;
