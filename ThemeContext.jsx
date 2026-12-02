import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // começa com o tema salvo no localStorage (ou "claro" se não tiver nada)
  const [tema, setTema] = useState(() => localStorage.getItem("tema") || "claro");

  // sempre que o tema mudar: põe a classe "dark" no <html> e salva a preferência
  useEffect(() => {
    document.documentElement.classList.toggle("dark", tema === "escuro");
    localStorage.setItem("tema", tema);
  }, [tema]);

  function alternarTema() {
    setTema(tema === "claro" ? "escuro" : "claro");
  }

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  );
}
