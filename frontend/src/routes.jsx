import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./views/Login";
import Signup from "./views/Signup";
import User from "./views/User";
import NotFound from "./views/NotFound";
import DefaultLayout from "./components/DefaultLayout";
import GuestLayout from "./components/GuestLayout";
import Dashboard from "./views/Dashboard";
import UserForm from "./views/UserForm";
import Plans from "./views/Plans";
import PlansForm from "./views/PlansForm";
import Subscribtion from "./views/Subscribtion";
import SubscriptionForm from "./views/SubscriptionForm";
import Member from "./views/Member";
import MemberForm from "./views/MemberForm";


const router =createBrowserRouter([
  {
    path: "/",
    element:<DefaultLayout/>,
    children:[
      {
        path: "/",
        element: <Navigate to="/users" />,
      },
      {
        path: "/users",
        element: <User/>,
      },
      {
        path: "/users/new",
        element: <UserForm key="new"/>,
      },
      {
        path: "/users/:id",
        element: <UserForm key="edit"/>,
      },
      {
        path: "/dashboard",
        element: <Dashboard/>,
      },
      {
        path: "/plans",
        element: <Plans/>,
      },
      {
        path: "/plans/new",
        element: <PlansForm/>,
      },
      {
        path: "/plans/:id",
        element: <PlansForm/>,
      },
      {
        path: "/subscriptions",
        element: <Subscribtion/>,
      },
      {
        path: "/subscriptions/new",
        element: <SubscriptionForm/>,
      },
      {
        path: "/subscriptions/:id",
        element: <SubscriptionForm/>,
      },
      {
        path: "/members",
        element: <Member/>,
      },
      {
        path: "/members/new",
        element: <MemberForm/>,
      },
      {
        path: "/members/:id",
        element: <MemberForm/>,
      },
    ]
  },
  {
    path: "/",
    element:<GuestLayout/>,
    children:[
      {
        path: "/login",
        element: <Login/>,
      },
      {
        path: "/signup",
        element: <Signup/>,
      },
    ]
  },
  {
    path: "*",
    element: <NotFound/>,
  },
]);

export default router;