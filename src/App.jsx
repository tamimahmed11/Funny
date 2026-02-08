import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoseDay from "./pages/RoseDay";
import ProposeDay from "./pages/ProposeDay";
import ChocolateDay from "./pages/ChocolateDay";
import TeddyDay from "./pages/TeddyDay";
import PromiseDay from "./pages/PromiseDay";
import HugDay from "./pages/HugDay";
import KissDay from "./pages/KissDay";
import ValentineDay from "./pages/ValentineDay";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoseDay />} />
        <Route path="/propose" element={<ProposeDay />} />
        <Route path="/chocolate" element={<ChocolateDay />} />
        <Route path="/teddy" element={<TeddyDay />} />
        <Route path="/promise" element={<PromiseDay />} />
        <Route path="/hug" element={<HugDay />} />
        <Route path="/kiss" element={<KissDay />} />
        <Route path="/valentine" element={<ValentineDay />} />
      </Routes>
    </BrowserRouter>
  );
}
