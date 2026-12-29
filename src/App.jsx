import { ToastProvider } from "./context/ToastContext.jsx";
import { SiteDataProvider } from "./context/SiteDataContext.jsx";
import LandingPage from "./pages/LandingPage.jsx";

export default function App() {
  return (
    <ToastProvider>
      <SiteDataProvider>
        <LandingPage />
      </SiteDataProvider>
    </ToastProvider>
  );
}
