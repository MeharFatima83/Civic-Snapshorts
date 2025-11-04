// src/app/about/page.jsx


import Footer from "../../../component/Footer";
import Navbar from "../../../component/Navbar";



function AboutPage() {
  return (
    <>
      <Navbar/>
      <main className="p-6 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">About Civic Snapshot</h2>
        <p>
          Civic Snapshot is a MERN-based platform that helps citizens report civic issues like potholes, garbage, and waterlogging. Our goal is to improve public participation and help authorities take timely action.
        </p>
      </main>
      <Footer/>
    </>
  );
}

export default AboutPage;
