import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import HomePage from "./pages/HomePage";

function App() {

  useEffect(() => {
    const cursor = document.getElementById("custom-cursor");

    const moveCursor = (e) => {
      if (cursor) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <BrowserRouter>
      <div
        id="custom-cursor"
       className="fixed top-0 left-0 w-10 h-10 border border-black dark:border-white 
rounded-full pointer-events-none z-[9999] 
-translate-x-1/2 -translate-y-1/2 
transition-transform duration-150 ease-out"
      ></div>

      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;