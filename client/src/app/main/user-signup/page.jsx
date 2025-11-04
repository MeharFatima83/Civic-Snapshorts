// src/app/user-signup/page.jsx

import Footer from "../../../component/Footer";
import Navbar from "../../../component/Navbar";


function SignupPage() {
  return (
    <>
      <Navbar/>
      <main className="p-6 max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
        <form className="space-y-4">
          <input type="text" placeholder="Name" className="w-full p-2 border rounded" />
          <input type="email" placeholder="Email" className="w-full p-2 border rounded" />
          <input type="password" placeholder="Password" className="w-full p-2 border rounded" />
          <button className="w-full bg-green-500 text-white py-2 rounded">Sign Up</button>
        </form>
      </main>
      <Footer/>
    </>
  );
}

export default SignupPage;
