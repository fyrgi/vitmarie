import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import About from "./routes/about/About";
import Cart from "./routes/cart/Cart";
import Home from "./routes/home/Home";
import Login from "./routes/login/Login";
import MyPage from "./routes/my-page/MyPage";
import Product from "./routes/product/Product";
import Products from "./routes/products/Products";
import ThankYou from "./routes/thank-you/ThankYou";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/login" element={<Login />} />
        <Route path="/my-page" element={<MyPage />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>,
);
