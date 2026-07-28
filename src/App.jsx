import { Route, Routes } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { ContactPage } from "./components/ContactPage";
import { HomePage } from "./components/HomePage";
import { PortfolioPage } from "./components/PortfolioPage";
import { PricesPage } from "./components/PricesPage";
import { SeoMetadata } from "./components/SeoMetadata";

export default function App() {
  return (
    <>
      <SeoMetadata />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/prices" element={<PricesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}
