import { BrowserRouter, HashRouter, Routes, Route } from "react-router-dom";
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

// Builds de preview (fora do domínio real) usam HashRouter para a rota "/"
// funcionar em qualquer caminho de hospedagem.
const Router = import.meta.env.VITE_HASH_ROUTER === "1" ? HashRouter : BrowserRouter;

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/marin-hub" element={<MarinCoreRedirect />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Router>
);

export default App;
