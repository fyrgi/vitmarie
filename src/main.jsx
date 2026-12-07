import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Homepage</h1>} />
        <Route path="/products" element={<h1>All Products</h1>} />
        <Route path="/products/:slug" element={<h1>Product</h1>} />
        <Route path="/cart" element={<h1>Cart</h1>} />
        <Route path="/thank-you" element={<h1>Thank you!</h1>} />
        <Route path="/login" element={<h1>Login</h1>} />
        <Route path="/my-page" element={<h1>My Page</h1>} />
        <Route path="/about" element={<h1>About</h1>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
