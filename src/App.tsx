import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "@/sections/Header";
import { HeroSection } from "@/sections/HeroSection";
import { Main } from "@/sections/Main";
import { Footer } from "@/sections/Footer";
import { Modal } from "@/components/Modal";
import { SupportPage } from "@/pages/Support";
import { LoginPage } from "@/pages/Auth/Login";
import { RegisterPage } from "@/pages/Auth/Register";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { MyESimsPage, ProfilePage, IMoneyPage, ReferEarnPage, OrderHistoryPage, MyCartPage, DashboardCheckoutPage } from "@/pages/Dashboard";
import { DashboardWrapper } from "@/pages/Dashboard/DashboardWrapper";
import { AllDestinationsPage } from "@/pages/AllDestinations";
import { CountryEsimPage } from "@/pages/CountryEsim";
import { GiftCardsPage } from "@/pages/GiftCards";
import { InstallEsimIphonePage } from "@/pages/InstallEsimIphone";
import "@/index.css";


export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="relative text-sky-950 text-base not-italic normal-nums font-medium accent-auto box-border caret-transparent block min-h-screen tracking-[normal] leading-6 list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-montserrat">
              <div className="box-border caret-transparent hidden"></div>
              <div className="box-border caret-transparent">
                <div className="bg-brand-950 rounded-b-[24px] md:rounded-b-[40px] pb-8 md:pb-10">
                  <Header />
                  <HeroSection />
                </div>
                <Main />
                <Footer />
              </div>
              <div className="absolute box-border caret-transparent block"></div>
              <Modal />
            </div>
          }
        />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/support/install-esim-iphone" element={<InstallEsimIphonePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardWrapper />}>
            <Route path="/dashboard" element={<ProfilePage />} />
            <Route path="/dashboard/profile" element={<ProfilePage />} />
            <Route path="/dashboard/esims" element={<MyESimsPage />} />
            <Route path="/dashboard/money" element={<IMoneyPage />} />
            <Route path="/dashboard/refer" element={<ReferEarnPage />} />
            <Route path="/dashboard/cart" element={<MyCartPage />} />
            <Route path="/dashboard/checkout" element={<DashboardCheckoutPage />} />
            <Route path="/dashboard/orders" element={<OrderHistoryPage />} />
          </Route>
        </Route>

        <Route path="/gift-cards" element={<GiftCardsPage />} />
        <Route path="/all-esim" element={<AllDestinationsPage />} />
        <Route path="/:countryName" element={<CountryEsimPage />} />
      </Routes>
    </BrowserRouter>
  );
};
