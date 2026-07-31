import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import { MARINCORE_URL } from "@/content/site";

/** Rota herdada do site atual: /marin-hub redireciona para o Marin Core. */
const MarinCoreRedirect = () => {
  if (typeof window !== "undefined") {
    window.location.replace(MARINCORE_URL);
  }
  return null;
};

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/marin-hub" element={<MarinCoreRedirect />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
