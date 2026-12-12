import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";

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

        <Route
          path="/materi"
          element={<PlaceholderPage title="Materi Turunan" />}
        />

        <Route
          path="/kalkulator"
          element={<PlaceholderPage title="Kalkulator Turunan" />}
        />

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
