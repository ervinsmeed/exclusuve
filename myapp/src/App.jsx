import React from "react";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import MainRoutes from "./routes/MainRoutes";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main">
        <MainRoutes />
      </main>

      <Footer />
    </div>
  );
}

export default App;
