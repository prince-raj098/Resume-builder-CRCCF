import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import ResumeBuilderPage from "./pages/ResumeBuilderPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <header className="bg-slate-900 text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
            <h1 className="text-xl font-semibold">Dynamic Resume Builder</h1>
            <nav className="space-x-3 text-sm">
              <Link className="rounded bg-slate-700 px-3 py-1" to="/">
                Builder
              </Link>
              <Link className="rounded bg-slate-700 px-3 py-1" to="/admin">
                Admin Panel
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-4">
          <Routes>
            <Route path="/" element={<ResumeBuilderPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
