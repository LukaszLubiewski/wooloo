import { BrowserRouter, Route, Routes } from "react-router-dom";

import Login from "../views/Login";
import Register from "../views/Register";
import HomePage from "../views/HomePage";
import Layout from "../layouts/Layout";
import PrivateRoute from "./PrivateRoute";
import AddAdvertisement from "../views/AddAdvertisement";
import Advertisement from "../views/Advertisement";
import NotFound from "../views/NotFound";
import UserProducts from "../views/UserProducts";
import UserBuyedProducts from "../views/UserBuyedProducts";
import Category from "../views/Category";
import Favorites from "../views/Favorites";

const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />} path="/">
                    <Route index={true} element={<HomePage />} />
                    <Route path="logowanie" element={<Login />} />
                    <Route path="rejestracja" element={<Register />} />
                    <Route path="dodaj-ogloszenie" element={<PrivateRoute><AddAdvertisement /></PrivateRoute>} />
                    <Route path="twoja-sprzedaz" element={<PrivateRoute><UserProducts /></PrivateRoute>} />
                    <Route path="twoje-zakupy" element={<PrivateRoute><UserBuyedProducts /></PrivateRoute>} />
                    <Route path="ulubione" element={<PrivateRoute><Favorites /></PrivateRoute>} />
                    <Route path="ogloszenie/:id" element={<Advertisement />} />
                    <Route path="kategoria/:category" element={<Category />} />
                    <Route path="*" element={<NotFound />} />
                </Route>

            </Routes>
        </BrowserRouter>
    )
}

export default Router;