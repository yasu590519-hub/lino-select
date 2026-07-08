import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import LinoAssistant from "@/components/ai/LinoAssistant";

type Props = {
  children: React.ReactNode;
};

export default function PageLayout({ children }: Props) {
  return (
    <div className="min-h-screen bg-[#F8F6F2] flex flex-col">
      <Header />

      <main className="flex-1">
        {children}
      </main>

      <Footer />

      <CartDrawer />

      <LinoAssistant />
    </div>
  );
}