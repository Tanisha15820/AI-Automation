import { useState, useEffect } from "react";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import MenuIcon from "@mui/icons-material/Menu";
import NorthOutlinedIcon from '@mui/icons-material/NorthOutlined';
import "../index.css";

const HomePage = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [showTop, setShowTop] = useState(false);

  // Dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Scroll button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen transition-all duration-300">

      {/* Floating Menu Icon */}
      <div className="fixed top-6 right-6 z-50 h-12 w-12 flex items-center justify-center border border-gray-600 rounded-full bg-black/40 backdrop-blur-md hover:scale-105 transition">
        <MenuIcon />
      </div>

      {/* Container */}
      <div className="max-w-[1250px] mx-auto px-6">

        {/* Navbar */}
        <div className="flex items-center justify-between py-4">
          <h1 className="text-xl font-semibold">Dev V Trivedi</h1>

          <div className="flex items-center gap-4">

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="h-12 w-12 flex items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            >
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </button>

            {/* Say Hello */}
            <button className="bg-black dark:bg-white text-white dark:text-black px-6 h-12 rounded-full text-sm flex items-center">
              Say Hello ↗
            </button>
          </div>
        </div>

        {/* ================= HERO ================= */}
        <div className="relative rounded-[40px] overflow-hidden">

         <video
  autoPlay
  loop
  muted
  playsInline
  className="w-full h-[320px] md:h-[480px] object-cover opacity-80"
>
  <source src="/videos/hero-new.mp4" type="video/mp4" />
</video>
          {/* Overlay */}
          <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-14">

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70"></div>

            {/* Top Grid */}
            <div className="relative grid grid-cols-2 gap-x-16 gap-y-2 max-w-md text-white/90">
              <span>Innovations</span>
              <span>Creativity</span>
              <span>Experience</span>
              <span>Competence</span>
              <span>Passion</span>
              <span>Development</span>
              <span>Branding</span>
            </div>

            {/* Bottom */}
            <div className="relative flex items-end justify-between">

              {/* Left */}
              <div>
                {/* Glass Card */}
                <div className="inline-flex items-center gap-3 mb-10 bg-black/40 backdrop-blur-xl px-5 py-3 rounded-full border border-white/20 shadow-xl">
                  <div className="bg-white/10 p-2 rounded-full">
                    <div className="w-4 h-4 bg-teal-400 rotate-45 rounded-sm"></div>
                  </div>

                  <div>
                    <p className="text-white font-semibold text-sm">
                      Hey! I'm Dev V Trivedi,
                    </p>
                    <p className="text-white/80 text-xs">
                      digital designer & developer based in India
                    </p>
                  </div>
                </div>

                {/* Moving Text */}
                <div className="overflow-hidden">
                  <div className="marquee text-[80px] md:text-[140px] font-extrabold leading-none text-white/90 flex gap-12">
                    <span>Engineer ✦ AI Automation ✦</span>
                    <span>Engineer ✦ AI Automation ✦</span>
                  </div>
                </div>
              </div>

              {/* Right Circle */}
              <div className="hidden md:flex items-center justify-center w-28 h-28 rounded-full border border-white/30 text-white text-xs backdrop-blur-md bg-white/10">
                <div className="text-center">
                  ★ <br />
                  DOWNLOAD <br />
                  CV
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex justify-between items-center mt-4 text-sm text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Available for freelance
          </div>
          <p>Scroll for more ↓</p>
        </div>

        {/* ================= ABOUT ================= */}
        <div className="mt-24 grid md:grid-cols-2 gap-10 items-center">

          {/* Left */}
          <div>
  <p className="text-white font-bold uppercase text-md mb-4 tracking-wide">
    About Me
  </p>

  <h1 className="text-4xl md:text-7xl font-bold leading-tight">
    I don't just write code,
    <br />
    <span className="text-gray-500">
      I forge digital excellence.
    </span>
  </h1>

  <p className="mt-8 text-gray-400 text-2xl leading-relaxed max-w-xl ">
    I am an{" "}
    <span className="text-white font-semibold">
      AI & Automation Engineer
    </span>{" "}
    and{" "}
    <span className="text-white font-semibold">
      Tech Entrepreneur
    </span>{" "}
    based in Hyderabad, India. Founder of{" "}
    <span className="text-white font-semibold">
      Apxero
    </span>{" "}
    and{" "}
    <span className="text-white font-semibold">
      Hikari Webworks
    </span>.
  </p>

  {/* Quote */}
  <p className="mt-12 text-gray-500 text-lg max-w-lg">
    “Bridging the gap between cutting-edge AI technology and practical business applications.”
  </p>
</div>


          {/* Right Image */}
          <div className="rounded-3xl overflow-hidden">
            <img
              src="/images/dev.jpeg"
              alt="profile"
              className="w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>


      {/* Scroll To Top */}
    {showTop && (
  <button
    onClick={scrollToTop}
    className="fixed bottom-6 right-6 z-50 h-16 w-16 flex items-center justify-center rounded-full 
               bg-gray-600 text-white 
               hover:bg-white hover:text-black 
               shadow-lg hover:scale-110 transition"
  >
    <NorthOutlinedIcon className="text-3xl" />
  </button>
)}
{/* ===== PREMIUM TECH STRIP ===== */}
<div className="mt-14">

  {/* Top thin line */}
  <div className="w-full h-[1px] bg-white/10"></div>

  {/* Ticker */}
  <div className="ticker-wrapper">
    <div className="ticker-track">

      {[
        "AI AUTOMATION",
        "NEXT.JS",
        "REACT",
        "TYPESCRIPT",
        "PYTHON",
        "N8N",
        "SUPABASE"
      ].map((item, i) => (
        <span key={i}>
          {item} <span className="dot">•</span>
        </span>
      ))}

      {/* duplicate */}
      {[
        "AI AUTOMATION",
        "NEXT.JS",
        "REACT",
        "TYPESCRIPT",
        "PYTHON",
        "N8N",
        "SUPABASE"
      ].map((item, i) => (
        <span key={"dup-" + i}>
          {item} <span className="dot">•</span>
        </span>
      ))}

    </div>
  </div>
</div>

<div className="mt-40 px-6 md:px-12 lg:px-20">

  <div className="grid md:grid-cols-2 gap-12">

    {/* LEFT CARD */}
    <div className="group relative bg-lime-400 rounded-[50px] px-12 h-[480px] overflow-hidden">

      {/* TEXT */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 z-10">
        <h1 className="text-[80px] font-bold text-black leading-none">15+</h1>

        <p className="text-black text-lg mt-4 max-w-[220px]">
          Happy clients who trust my work
        </p>

        <button className="mt-8 px-6 py-3 rounded-full border border-black/20">
          Studio ↗
        </button>
      </div>

      {/* IMAGE CENTER */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2">
        <img
          src="/images/astronaut.png"
          alt="astronaut"
          className="w-72 transition duration-700 ease-out 
          group-hover:translate-x-6 group-hover:-translate-y-4 group-hover:rotate-6"
        />
      </div>

    </div>

    {/* RIGHT CARD */}
    <div className="group relative bg-[#0c0c0c] border border-white/10 rounded-[50px] px-12 h-[480px] overflow-hidden">

      {/* TEXT */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 z-10">
        <h1 className="text-[80px] font-bold text-white leading-none">100%</h1>

        <p className="text-gray-400 text-lg mt-4">
          Customer satisfaction
        </p>

        <p className="text-gray-500 text-sm mt-2">
          80% Clients come back for new projects
        </p>
      </div>

      {/* IMAGE CENTER */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2">
        <img
          src="/images/spacecraft.png"
          alt="spacecraft"
          className="w-80 transition duration-700 ease-out 
          group-hover:translate-x-8 group-hover:-translate-y-5 group-hover:rotate-3"
        />
      </div>

    </div>

    
  </div>
  {/* ===== EXTRA STATS CARDS ===== */}
<div className="mt-16">
  <div className="grid md:grid-cols-2 gap-12">

    {/* LEFT CARD */}
    <div className="group relative bg-[#0c0c0c] border border-white/10 rounded-[50px] h-[480px] px-12 py-12 overflow-hidden">

      {/* TEXT */}
      <div className="relative z-10">
        <h1 className="text-[80px] font-bold text-white leading-none">2+</h1>

        <p className="mt-4 text-gray-400 text-lg max-w-[260px]">
          Years of professional experience in designing digital products
        </p>
      </div>

      {/* IMAGE */}
      <img
        src="/images/robot.png"
        alt="robot"
        className="absolute right-6 bottom-0 w-[300px]
        transition duration-700 ease-out
        group-hover:translate-x-6 group-hover:-translate-y-4"
      />

    </div>

    {/* RIGHT CARD */}
    <div className="group relative bg-[#0c0c0c] border border-white/10 rounded-[50px] h-[480px] px-12 py-12 overflow-hidden">

      {/* TEXT */}
      <div className="relative z-10">
        <h1 className="text-[80px] font-bold text-white leading-none">25+</h1>

        <p className="mt-4 text-gray-400 text-lg">
          Successfully completed projects
        </p>

        <button className="mt-10 px-6 py-3 rounded-full border border-white/20 text-white">
          Works ↗
        </button>
      </div>

      {/* IMAGE */}
      <img
        src="/images/astronaut-helmet.webp"
        alt="helmet"
        className="absolute right-0 bottom-0 w-[260px]
        transition duration-700 ease-out
        group-hover:translate-x-4 group-hover:-translate-y-4"
      />

    </div>

  </div>
</div>
</div>

{/* ===== SELECTED WORKS ===== */}
<div className="bg-black text-white py-32">

  <div className="max-w-[1500px] mx-auto px-16 grid grid-cols-1 md:grid-cols-[38%_62%] gap-0">

    {/* LEFT SIDE */}
    <div className="sticky top-32 h-fit">
      <h1 className="text-[122px] leading-[0.9] font-bold tracking-tight">
        Selected <br /> Works
      </h1>

      <p className="mt-8 text-gray-500 max-w-[320px] text-xl leading-relaxed">
        Distinctive digital experiences engineered for impact. 
        A showcase of technical precision and creative direction.
      </p>

      <div className="mt-10 text-sm text-gray-400 flex items-center gap-2 cursor-pointer hover:text-white transition">
        View Archive
        <span>↗</span>
      </div>
    </div>

    {/* RIGHT SIDE */}
    <div className="flex flex-col gap-20">

      {/* CARD */}
      <div className="group relative">

         <div className="rounded-[40px] overflow-hidden">
  <div className="rounded-[30px] overflow-hidden bg-black shadow-2xl">
    <img
      src="/images/apxero.png"
      alt="project"
      className="w-full h-[500px] object-cover group-hover:scale-105 transition duration-500"
    />
  </div>
</div>

        <div className="mt-6">
          <h2 className="text-4xl font-semibold tracking-tight">Apxero</h2>
          <p className="text-gray-500 mt-2 max-w-[500px]">
            Intelligent career assistance platform evolving from resume building to full career lifecycle management
          </p>
        </div>
      </div>

      {/* CARD */}
     <div className="group relative">

         <div className="rounded-[40px] overflow-hidden">
  <div className="rounded-[30px] overflow-hidden bg-black shadow-2xl">
    <img
      src="/images/hikari.png"
      alt="project"
      className="w-full h-[500px] object-cover group-hover:scale-105 transition duration-500"
    />
  </div>
</div>

        <div className="mt-6">
          <h2 className="text-4xl font-semibold tracking-tight">Hikari Webworks</h2>
          <p className="text-gray-500 mt-2 max-w-[500px]">
            Full-service digital agency infrastructure including custom CRM, client portals, and automated lead pipelines.
          </p>
        </div>
      </div>


      {/* CARD */}
      <div className="group relative">

         <div className="rounded-[40px] overflow-hidden">
  <div className="rounded-[30px] overflow-hidden bg-black shadow-2xl">
    <img
      src="/images/crm.png"
      alt="project"
      className="w-full h-[500px] object-cover group-hover:scale-105 transition duration-500"
    />
  </div>
</div>

        <div className="mt-6">
          <h2 className="text-4xl font-semibold tracking-tight">Enterprise CRM</h2>
          <p className="text-gray-500 mt-2 max-w-[500px]">
            Custom-built CRM for agency operations featuring pipeline visualization, automated workflows, and business analytics.
          </p>
        </div>
      </div>

       {/* CARD */}
      <div className="group relative">

         <div className="rounded-[40px] overflow-hidden">
  <div className="rounded-[30px] overflow-hidden bg-black shadow-2xl">
    <img
      src="/images/quora-automation.png"
      alt="project"
      className="w-full h-[500px] object-cover group-hover:scale-105 transition duration-500"
    />
  </div>
</div>

        <div className="mt-6">
          <h2 className="text-4xl font-semibold tracking-tight">Quora Automation</h2>
          <p className="text-gray-500 mt-2 max-w-[500px]">
            Advanced Python system for intelligent engagement with anti-detection fingerprinting and AI-powered interaction.
          </p>
        </div>
      </div>

       {/* CARD */}
      <div className="group relative">

         <div className="rounded-[40px] overflow-hidden">
  <div className="rounded-[30px] overflow-hidden bg-black shadow-2xl">
    <img
      src="/images/rezumex.png"
      alt="project"
      className="w-full h-[500px] object-cover group-hover:scale-105 transition duration-500"
    />
  </div>
</div>

        <div className="mt-6">
          <h2 className="text-4xl font-semibold tracking-tight">Rezumex</h2>
          <p className="text-gray-500 mt-2 max-w-[500px]">
           First-gen AI resume builder with ATS compatibility checking and real-time content optimization.
          </p>
        </div>
      </div>

    </div>

  </div>

</div>
    </div>

    
  );
};

export default HomePage;