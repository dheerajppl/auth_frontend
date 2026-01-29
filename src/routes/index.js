import Dashboard from "../pages/Dashboard";
import Home from '../pages/Home'

export const publicRoutes = [
  
  { path: "/", Component: Home },
];

export const privateRoutes = [
  { path: "/Dashboard", Component: Dashboard },
];
