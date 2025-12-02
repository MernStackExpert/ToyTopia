import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";
import ToyDetails from "../Pages/ToyDetails";
import LoginAuth from "../Pages/Auth/LoginAuth";
import RegisterAuth from "../Pages/Auth/RegisterAuth";
import PrivetRoute from "./PrivetRoute";
import MyProfile from "../Pages/MyProfile";
import ForgetPassword from "../Pages/ForgetPassword";
import NotFound from "../Pages/NotFound";
import Community from "../Pages/Community";
import AllToys from "../Pages/AllToys";
import About from "../Pages/About";
export const route = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/toy/:id",
        element: (
            <ToyDetails />
         
        ),
      },
      {
        path: "/my-profile",
        element: (
          <PrivetRoute>
            <MyProfile />
          </PrivetRoute>
        ),
      },
      {
        path: "/register",
        Component: RegisterAuth,
      },
      {
        path: "/login",
        Component: LoginAuth,
      },
      {
        path: "/forget-password",
        Component: ForgetPassword,
      },
      {
        path: "/community",
        element: (
          <PrivetRoute>
            <Community />
          </PrivetRoute>
        ),
      },
      {
        path: "/alltoys",
        Component: AllToys
      },
      {
        path: "/about",
        Component: About
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
