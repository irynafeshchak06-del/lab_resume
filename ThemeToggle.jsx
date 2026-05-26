import { useEffect, useState } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 7 && hour < 21) {
      setDark(false);
    } else {
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    setDark((prev) => !prev);
  };

  const theme = dark
    ? {
        base: "#999797",
        dark: "#262524",
        light: "#787674",
      }
    : {
        base: "#f2f0f0",
        dark: "#595654",
        light: "#dedad7",
      };

  return (
    <>
      <button
        onClick={toggleTheme}
        className="fixed top-[20px] right-[20px] w-[50px] h-[50px] rounded-full flex items-center justify-center shadow-md z-50 transition-all text-xl"
        style={{ backgroundColor: theme.base, color: theme.dark }}
      >
        {dark ? "🌙" : "☀️"}
      </button>

      <style>
        {`
          body {
            background-color: ${theme.base};
            color: ${theme.dark};
            transition: background-color 0.3s ease, color 0.3s ease;
          }
        `}
      </style>
    </>
  );
}

export default ThemeToggle;