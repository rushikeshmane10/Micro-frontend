import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ShellLayout from "./layout/Navbar-sideBar";

const HomePage = React.lazy(() => import("integri_component/HomePage"));
const AboutPage = React.lazy(() => import("integri_component/AboutPage"))
import Temppage from "./tempcomponents/Temp";

export default function App() {
    return (
      <div className="w-full">
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<ShellLayout />}>
              <Route path="/integri/home" element={<HomePage />} />
              <Route path="/integri/about" element={<AboutPage />} />
              <Route path="/integri/about" element={<AboutPage />} />
              <Route path="/integri/about" element={<AboutPage />} />
              <Route path="/integri/about" element={<AboutPage />} />
              <Route path="/integri/about" element={<AboutPage />} />
              <Route path="/integri/about" element={<AboutPage />} />
              <Route path="/temppage" element={<Temppage />} />
            </Route>
          </Routes>
        </Suspense>
      </div>
    );
  }
  