import Header from "./components/Header";
import Footer from "./components/Footer";
import SpotList from "./pages/SpotList";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <SpotList />
      </main>
      <Footer />
    </div>
  );
}

export default App;
