import { createContext, useContext, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

// 1. Create a Theme Context (shared state container)
const ThemeContext = createContext();

// 2. Theme Provider component — wraps the app and provides theme state
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light"); // initial theme is "light"

  // Function to toggle between light and dark themes
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // Value object shared with all components
  const value = {
    theme,              // current theme string ("light" or "dark")
    toggleTheme,        // function to switch theme
    isDark: theme === "dark", // convenience boolean
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// 3. Custom hook to use the Theme Context
export function useTheme() {
  const context = useContext(ThemeContext);

  // Safety check: ensures hook is used inside ThemeProvider
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context; // returns {theme, toggleTheme, isDark}
}

// 4. Theme toggle button component
function ThemeToggleButton() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme} // toggles theme when clicked
      className={`relative cursor-pointer w-16 h-8 rounded-full transition-colors duration-300 
        ${isDark ? "bg-blue-600" : "bg-gray-300"}`} // background changes with theme
    >
      {/* White circle that slides left/right depending on theme */}
      <div
        className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white transition-transform duration-300 
          flex items-center justify-center ${isDark ? "transform translate-x-8" : ""}`}
      ></div>
      {/* Icon changes with theme */}
      {isDark ? <FaMoon /> : <FaSun />}
    </button>
  );
}

// 5. Theme card component
function ThemeCard({ title, children }) {
  const { isDark } = useTheme();
  return (
    <div
      className={`${isDark ? "bg-dark-600" : "bg-white text-gray-800"} 
      rounded-xl bg-gray-800 py-5 px-15 border-2 mt-5`}
    >
      <h3 className="font-bold text-lg">{title}</h3>
      <div>{children}</div>
    </div>
  );
}

// Layout container for arranging children
function Container({ children, layout = "vertical" }) {
  const layoutClasses = {
    vertical: "flex flex-col space-y-4",
    horizontal: "flex flex-row flex-wrap gap-4",
    grid: "grid grid-cols-1 md:grid-cols-2 gap-4",
  };

  return <div className={layoutClasses[layout]}>{children}</div>;
}

// 6. ChildrenProps component — displays user info and statistics
function ChildrenProps({ clickCount, theme, isDark, status }) {
  return (
    <div className="space-y-6">
      <Container layout="grid">
        {/* User Information card */}
        <ThemeCard title="User Information">
          <p className="text-sm font-semibold">
            <strong className="mr-20">Name:</strong> John Doe
          </p>
          <p className="text-sm font-semibold">
            <strong className="mr-20">Email:</strong> john@example.com
          </p>
          <p className="text-sm font-semibold">
            <strong className="mr-22">Role:</strong> Developer
          </p>
        </ThemeCard>

        {/* Statistics card */}
        <ThemeCard title="Statistics">
          <p className="text-sm font-semibold">
            <strong className="mr-15">Total Clicks:</strong> {clickCount}
          </p>
          <p className="text-sm font-semibold">
            <strong className="mr-22">Theme:</strong> {theme}
          </p>
          <p className="text-sm font-semibold">
            <strong className="mr-23">Status:</strong> {status}
          </p>
        </ThemeCard>
      </Container>
    </div>
  );
}

// 7. Themed button component
function ThemedButton({ children, variant = "primary", onClick }) {
  const { isDark } = useTheme();

  // Return CSS classes depending on variant + theme
  const getButtonClasses = () => {
    if (variant === "primary") {
      return isDark
        ? "bg-blue-600 hover:bg-blue-700 text-white"
        : "bg-red-500 hover:bg-red-600 text-white";
    }
    if (variant === "secondary") {
      return isDark
        ? "bg-gray-700 hover:bg-gray-600 text-white"
        : "bg-blue-500 hover:bg-blue-600 text-white";
    }
  };

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl mx-2 mt-5 ${getButtonClasses()}`}
    >
      {children}
    </button>
  );
}

// 8. Main ThemeToggler component
export default function ThemeToggler() {
  const { isDark, theme } = useTheme();
  const [clickCount, setClickCount] = useState(0); // track button clicks
  const [status, setStatus] = useState("Idle");    // track status message

  // Handlers for buttons
  const handlePrimaryAction = () => {
    setClickCount((prev) => prev + 1);
    setStatus("Primary clicked");
    alert(`Primary Action clicked! Current theme: ${isDark ? "Dark" : "Light"}`);
  };

  const handleSecondaryAction = () => {
    setClickCount((prev) => prev + 1);
    setStatus("Secondary clicked");
    alert(`Secondary Action clicked! Current theme: ${isDark ? "Dark" : "Light"}`);
  };

  const handleResetCounter = () => {
    setClickCount(0);
    setStatus("Reset");
  };

  return (
    <section
      className={`p-8 rounded-xl shadow-lg transition-colors duration-300 
      ${isDark ? "bg-gray-900 text-white" : "bg-white text-gray-800"}`}
    >
      {/* Header with toggle */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-bold">Theme Toggler</h2>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium">
            {isDark ? "Dark Mode" : "Light Mode"}
          </span>
          <ThemeToggleButton />
        </div>
      </div>

      <p className="text-lg">
        This section demonstrates theme toggling using Context API and props.
        The theme state is shared across all child components without prop drilling.
      </p>

      {/* Statistics + User Info */}
      <ChildrenProps
        clickCount={clickCount}
        theme={theme}
        isDark={isDark}
        status={status}
      />

      {/* Interactive demo buttons */}
      <div
        className={`rounded-xl py-5 px-15 border-2 mt-5 
        ${isDark ? "bg-dark-600" : "bg-white text-gray-800"} bg-gray-800`}
      >
        <h2 className="text-xl font-bold">Interactive Demo</h2>
        <p className="text-lg">
          Try clicking the buttons to see how they adapt to the current theme:
        </p>
        <ThemedButton variant="primary" onClick={handlePrimaryAction}>
          Primary Action
        </ThemedButton>
        <ThemedButton variant="secondary" onClick={handleSecondaryAction}>
          Secondary Action
        </ThemedButton>
        <ThemedButton onClick={handleResetCounter}>
          Reset Counter
        </ThemedButton>
      </div>
    </section>
  );
}