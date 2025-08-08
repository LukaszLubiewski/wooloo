import { Navigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

interface Props{
    children: React.ReactNode
}

const PrivateRoute = ({children}: Props) => {
    const {isLogged} = useAuth();

    if(!isLogged){
        return <Navigate to="/logowanie" />
    }

    return <>{children}</>
}

export default PrivateRoute;