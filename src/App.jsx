import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import { Route, Routes , Outlet } from "react-router-dom";
import Summary_of_Activities from "./Pages/Summary_of_Activities";
import Plus from "./Pages/Plus";
import Orders from "./Pages/Orders";
import My_lists from "./Pages/My_lists";
import Views_and_Questions from "./Pages/Views_and_Questions";
import Sidbar from "./Components/Sidbar";
import Profile from "./Components/Profile";
import Not_found from "./Pages/Not_found";
import Products from "./Pages/Products";
import ProductDetail from "./Pages/ProductDetail";
import Login from "./Pages/Login";
import Wallet from "./Pages/Wallet";


function App() {
  const[isUserLoggedIn , setIsUserLoggedIn] = useState(false);
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Profile />}>
        <Route path="Summart_of_Acrivities" element={<Summary_of_Activities />} />
        <Route path="plus" element={<Plus />}/>
        <Route path="orders" element={<Orders />}/>
        <Route path="my_list" element={<My_lists />}/>
        <Route path="views_and_questions" element={<Views_and_Questions />}/>
        <Route path="wallet" element={<Wallet />} />
        <Route path="login" element={<Login/>} isUserLoggedIn={isUserLoggedIn} setIsUserLoggedIn={setIsUserLoggedIn}/>
        </Route>
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="*" element={<Not_found />} />
      </Routes>
    </div>
  );
}

export default App;