import React from "react";
import "./App.css";
import { Container } from "react-bootstrap";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import { ShoppingCartProvider } from "./Context/Shoppingcart";

export const App: React.FunctionComponent = () => {
  
  return (
    <div className="body">
      <ShoppingCartProvider>
        <Container className="mb-4">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </Container>
      </ShoppingCartProvider>
    </div>
  );
};
