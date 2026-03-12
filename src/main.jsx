import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'
import Testimonials from './pages/Testimonials';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Testimonials/>,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} />

  </StrictMode>,
)
