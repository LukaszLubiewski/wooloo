import { Outlet } from "react-router-dom";
import UnloggedNavbar from "../components/navbars/UnloggedNavbar";
import LoggedNavbar from "../components/navbars/LoggedNavbar";
import { useAuth } from "../contexts/AuthContext";
import Footer from "../components/Footer";

const Layout = () => {
    const {isLogged} = useAuth();

    return (
        <div className="d-flex flex-column min-vh-100">
            <div className="flex-grow-1">
                {isLogged ? <LoggedNavbar /> : <UnloggedNavbar />}   
                <Outlet />
            </div>
            <Footer />
        </div>
    )
}

export default Layout;