import Navbar from "./Navbar";
import Footer from "./Footer";
import Breadcrumb from "./Breadcrumb";
import Container from "./Container";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 py-8">
        <Container>
          <Breadcrumb />
          <Outlet />
        </Container>
      </main>

      <Footer />
    </div>
  );
}
