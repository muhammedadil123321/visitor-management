import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="ml-64">
        <Navbar />

        <main className="px-8 pt-24 ">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;