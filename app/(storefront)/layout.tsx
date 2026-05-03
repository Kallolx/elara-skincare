import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import CategorySidebar from "@/components/CategorySidebar";
import MobileMenu from "@/components/MobileMenu";
import AuthModal from "@/components/AuthModal";

export default function StorefrontLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <CartSidebar />
      <CategorySidebar />
      <AuthModal />
      <MobileMenu />
      <main className="flex-1 pt-20 md:pt-24">{children}</main>
      <Footer />
    </>
  );
}
