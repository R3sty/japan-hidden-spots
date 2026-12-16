import Header from "./components/Header";
import Footer from "./components/Footer";
import SpotList from "./pages/SpotList";
import SpotPage from "./pages/SpotPage";
import AddSpot from "./pages/AddSpot";
import EditSpot from "./pages/EditSpot";
import { Routes, Route } from "react-router";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="max-w-[1800px] mx-auto">
          <Routes>
            <Route path="/" element={<SpotList />} />
            <Route path="/spots/:id" element={<SpotPage />} />
            <Route path="/spots/new" element={<AddSpot />} />
            <Route path="/spots/:id/edit" element={<EditSpot />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
