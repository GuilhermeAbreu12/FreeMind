import { authContext } from "../contexts/AuthContext";
import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";

function PrivateRoute(){
    const { user, loading } = useContext(authContext)
   
    if (loading) return <p>Carregando ...</p>
    if (user) return <Outlet />
    
    return <Navigate to='/' replace />
}
export default PrivateRoute;
