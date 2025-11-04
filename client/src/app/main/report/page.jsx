// src/app/report/page.jsx

import Footer from "../../../component/Footer";
import Navbar from "../../../component/Navbar";


function ReportPage() {
  return (
    <>
      <Navbar/>
      <main className="p-6 max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Report an Issue</h2>
        <form className="space-y-4">
          <input type="file" className="w-full p-2 border rounded" />
          <input type="text" placeholder="Location" className="w-full p-2 border rounded" />
          <select className="w-full p-2 border rounded">
            <option>Select Category</option>
            <option>Pothole</option>
            <option>Garbage</option>
            <option>Waterlogging</option>
            <option>Streetlight</option>
          </select>
          <textarea placeholder="Description" className="w-full p-2 border rounded" rows="4"></textarea>
          <button className="w-full bg-yellow-500 text-white py-2 rounded">Submit</button>
        </form>
      </main>
      <Footer/>
    </>
  );
}

export default ReportPage;
