// src/app/home/page.jsx


import Footer from "../../../component/Footer";
import Navbar from "../../../component/Navbar";


function HomePage() {
  return (
    <>
    <Navbar/>
      <main className="p-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Welcome to Civic Snapshot</h2>
        <p>Report civic issues and help improve your city.</p>
      </main>
      <Footer/>
    </>
  );
}

export default HomePage;
