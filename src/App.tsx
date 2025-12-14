import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "@/sections/Header";
import { HeroSection } from "@/sections/HeroSection";
import { Main } from "@/sections/Main";
import { Footer } from "@/sections/Footer";
import { Modal } from "@/components/Modal";
import { MalaysiaEsimPage } from "@/pages/MalaysiaEsim";
import { SupportPage } from "@/pages/Support";
import "@/index.css";


export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <body className="relative text-sky-950 text-base not-italic normal-nums font-medium accent-auto box-border caret-transparent block h-full tracking-[normal] leading-6 list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-montserrat">
              <div className="box-border caret-transparent hidden"></div>
              <div className="box-border caret-transparent">
                <div className="bg-brand-950 rounded-b-[40px] pb-10">
                  <Header />
                  <HeroSection />
                </div>
                <Main />
                <Footer />
              </div>
              <div className="absolute box-border caret-transparent block"></div>
              <Modal />
            </body>
          }
        />
        <Route path="/malaysia-esim" element={<MalaysiaEsimPage />} />
        <Route path="/support" element={<SupportPage />} />
      </Routes>
    </BrowserRouter>
  );
};
