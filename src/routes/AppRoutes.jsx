
import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/home/Home";
import Layout from "../layout/Layout";
import Auth from "../pages/authh/Auth";

import ProductDetails from "../pages/products/ProductDetails";
import ProductDetails2 from "../pages/products/ProductDetails2";
import CategoryProducts from "../components/CategoryProducts";
import Cart from "../pages/cart/Cart";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Home Page */}
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />

      {/* Login Page */}
      <Route
        path="/login"
        element={<Auth />}
      />

      {/* Signup Page */}
      <Route
        path="/signup"
        element={<Auth />}
      />

      {/* Existing Mobile Product Details Page */}
      <Route
        path="/product/:id"
        element={
          <Layout>
            <ProductDetails />
          </Layout>
        }
      />

      {/* Category Products Page */}
      <Route
        path="/category/:categoryId"
        element={
          <Layout>
            <CategoryProducts />
          </Layout>
        }
      />

      {/* New Product Details Page */}
      <Route
        path="/product-details/:id"
        element={
          <Layout>
            <ProductDetails2 />
          </Layout>
        }
      />
<Route
  path="/cart"
  element={
    <Layout>
      <Cart />
    </Layout>
  }
/>
    </Routes>
  );
};

export default AppRoutes;
