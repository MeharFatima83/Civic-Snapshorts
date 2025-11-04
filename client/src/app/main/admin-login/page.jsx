// src/app/about/admin-login/page.jsx

import Footer from "../../../component/Footer";
import Navbar from "../../../component/Navbar";



function AdminLoginPage() {
  return (
    <>
      <Navbar/>
      <main className="p-6 max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
        <form className="space-y-4">
          <input type="email" placeholder="Admin Email" className="w-full p-2 border rounded" />
          <input type="password" placeholder="Password" className="w-full p-2 border rounded" />
          <button className="w-full bg-red-500 text-white py-2 rounded">Login</button>
        </form>
      </main>
      <Footer/>
    </>
  );
}

export default AdminLoginPage;
