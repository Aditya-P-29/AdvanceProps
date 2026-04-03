
import "./App.css";
import BasicProps from "./components/BasicProps.jsx";
import ChildrenProps from "./components/ChildrenProps.jsx";
import ComplexProps from "./components/ComplexProps.jsx";
import RefProps from "./components/RefProps.jsx";
import ThemeToggler, {
  ThemeProvider,
  useTheme,
} from "./components/ThemeToggler.jsx";
import {
  FaBox,
  FaStar,
  FaRegSmile,
  FaMapMarkerAlt,
  FaAdjust,
} from "react-icons/fa";

function Navigation() {
  const isDark = true;
  const sections = [
    { id: "basic", label: "Basic Props", icon: <FaBox /> },
    { id: "children", label: "Children Props", icon: <FaRegSmile /> },
    { id: "complex/nested", label: "Complex Props", icon: <FaStar /> },
    { id: "ref", label: "Ref Props", icon: <FaMapMarkerAlt /> },
    { id: "theme", label: "Theme Props", icon: <FaAdjust /> },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`sticky top-0 z-50 shadow-md transition-colors ${
        isDark ? "bg-gray-800" : "bg-white"
      }`}
    >
      <div className="conatiner mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="flex  items-center px-4  py-2 rounded-lg font-md bg-blue-600 text-white mr-5 ml-5 hover:bg-sky-500 cursor-pointer"
            >
              <span className="">{section.icon}</span>
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function AppContent() {
  // const isDark = true;
  const { isDark } = useTheme();

  return (
    <div
      className={`min-h-screen bg-gray-800 ${isDark ? "bg-gray-900 " : "bg-linear-to-br from-blue-50 to-purple-50"} `}
    >
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <header
          className={`text-center mb-12 transition-colors ${
            isDark ? "text-white" : "text-gray-800"
          }`}
        >
          <h1 className="text-5xl font-bold mb-4">React Props explained!</h1>
          <p
            className={`text-xl ${isDark ? "text-gray-300" : "text-gray-600"}`}
          >
            A comprehensive guide to understanding props in React
          </p>
        </header>
        <div className="space-y-8">
          <div id="basic" className="scroll-mt-24">
            <BasicProps />
          </div>
          <div id="children" className="scroll-mt-24">
            <ChildrenProps />
          </div>
          <div id="complex/nested" className="scroll-mt-24">
            <ComplexProps />
          </div>
          <div id="ref" className="scroll-mt-24">
            <RefProps />
          </div>
          <div id="theme" className="scroll-mt-24">
            <ThemeToggler />
          </div>
        </div>

        <footer
          className={`mt-12 text-center text-white pb-8 transition-colors ${isDark ? "text-gray-400" : "text-gray-600"}`}
        >
          <p className={`text-md font-semibold ${isDark ? "bg-gray-900 text-white" : "bg-white/10 text-gray-800"} `}>
            Made with love using React, npm and tailwindcss
          </p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
