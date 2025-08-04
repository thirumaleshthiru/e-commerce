import { Routes,Route } from "react-router-dom"
import Register from "../pages/Register"
import Login from "../pages/Login"
import Dashboard from "../pages/Dashboard"
import Products from "../pages/Products"
import NoPage from "../pages/NoPage"
import Home from "../pages/Home"
function RouteX() {
return (
<Routes>
<Route  element= {<NoPage />} path="/*"  />
<Route  element= {<Home/>} path="/"  />
<Route  element= {<Register />} path="/register"  />
<Route  element= {<Login />} path="/login"  />
<Route  element= {<Dashboard  />} path="/dashboard"  />
 <Route  element= {<Products  />} path="/products"  />
</Routes>
)
}

export default RouteX;
