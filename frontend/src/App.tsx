import { FC } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "@/pages/Home";
import OrderPage from "@/pages/OrderPage";
import RegisterPage from "@/pages/RegisterPage";
import Posts from "@/pages/Posts.tsx";
import Products from "@/pages/Products.tsx";
import { Layout } from "./Layout";

const App: FC = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route path='' element={<Home />}/>
          <Route path='posts' element={<Posts />}/>
          <Route path='products' element={<Products />}/>
          <Route path='register' element={<RegisterPage />}/>
          <Route path='order' element={<OrderPage />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
