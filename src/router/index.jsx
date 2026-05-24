import {
  createBrowserRouter,
  
} from "react-router-dom";
import Home from "../pages/Home";
import Layout from "../pages/layouts/Layout";
import Create from "../pages/Create";
import Search from "../pages/Search";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
        {
            path:"",
            element:<Home/>
        },
        {
            path:"/Create",
            element:<Create/>
        },
        {
            path:"/Search",
            element:<Search/>
        }
    ]
  },
]);

export default router;