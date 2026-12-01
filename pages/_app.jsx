import { useEffect, useState } from "react";
import "../styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import Layout from "@/components/Layout/Layout";
import { Provider } from "react-redux";
import { store } from "store/store";
import SignIn from "./login";
import { authProvider } from "src/authProvider";
import PwaController from "@/components/PWA/PwaController";

function MyApp({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <Auth>
        <Layout>
          <Component {...pageProps} />
        </Layout>
        <PwaController />
      </Auth>
      {/* แจ้งผลการทำงานทุกหน้าในที่เดียว — แทน alert() ของเบราว์เซอร์ */}
      <ToastContainer newestOnTop limit={3} />
    </Provider>
  );
}


// รอให้ mount ก่อนอ่านคุกกี้ เพื่อให้ HTML รอบแรกตรงกันทั้งสองฝั่ง
function Auth({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-white" aria-busy="true">
        <span className="w-8 h-8 rounded-full border-2 border-teal-600 animate-spin border-t-transparent" />
        <span className="sr-only">กำลังตรวจสอบการเข้าสู่ระบบ</span>
      </div>
    );
  }

  if (!authProvider.check().authenticated) return <SignIn />;

  return <>{children}</>;
}

export default MyApp;
