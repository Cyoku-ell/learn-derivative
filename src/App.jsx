import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Materials from "./pages/Materials";
import CalculatorPage from "./pages/Calculator";

function PlaceholderPage({ title }) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
      <p className="mt-2 text-slate-500">
        Halaman ini sedang dalam pengembangan.
      </p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/materi" element={<Materials />} />
        <Route path="/kalkulator" element={<CalculatorPage />} />

        <Route
          path="/quiz"
          element={<PlaceholderPage title="Latihan Quiz" />}
        />

        <Route
          path="/hasil"
          element={<PlaceholderPage title="Hasil Belajar" />}
        />
      </Route>
    </Routes>
  );
}

export default App;
