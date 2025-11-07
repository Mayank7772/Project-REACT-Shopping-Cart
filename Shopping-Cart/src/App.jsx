import { createBrowserRouter,RouterProvider} from "react-router-dom";

import './App.css'
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Cart from "./components/Cart";


const router=createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
        <Navbar/>
        <Home/>
        
      </div>
    },
    {
      path:"/cart",
      element:
      <div>
        <Navbar/>
        <Cart/>
      </div>
    }
  ]

)
function App() {

  return (

    <div>
      <RouterProvider router={router}>
      <Home/>
      </RouterProvider>
    </div>
  )
}

export default App
