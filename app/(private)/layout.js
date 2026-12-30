import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export default function PrivateLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
