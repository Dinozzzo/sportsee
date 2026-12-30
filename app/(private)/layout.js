import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

// Layout commun aux pages accessibles une fois connecté
export default function PrivateLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
