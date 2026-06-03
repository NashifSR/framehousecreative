import "./globals.css";
import NavBar from "./sharedComponents/NavBar";
import Footer from "./sharedComponents/Footer";
import SmoothScroll from "./Components/SmoothScroll";

export const metadata = {
  title: "Frame House Creative",
  description: "Modern creative agency specializing in design, editing, and development.",
};

export default function RootLayout({ children }) {
  return (
    // 1. Added suppressHydrationWarning to stop browser extension attribute flags
    <html lang="en" suppressHydrationWarning>
      <body className="relative min-h-screen flex flex-col overflow-x-hidden text-white bg-black">
        
        {/* 1. BACKGROUND (Stays static on server) */}
        <div className="fixed inset-0 -z-50 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-white/5 blur-3xl rounded-full" />
        </div>

        {/* 2. NAVBAR (Sticky header stays clean) */}
        <header className="sticky top-0 z-50 px-4 md:px-6 pt-4">
          <NavBar />
        </header>

        {/* 3. MAIN (Hydration-Safe Scroll Wrapper Execution) */}
        <main className="relative flex-grow z-10">
          {/* If your <SmoothScroll> component still throws errors after this layout patch,
            open your `Components/SmoothScroll.jsx` file and make sure its entire internal 
            initialization code is wrapped completely inside a `useEffect` hook!
          */}
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </main>

        {/* 4. FOOTER */}
        <footer className="relative z-10 mt-20">
          <Footer />
        </footer>

      </body>
    </html>
  );
}