import CardList from "../components/CardList";
import { useTheme } from "../context/ThemeContext";

export default function Home() {
  const { isDark, toggleDark } = useTheme();

  return (
    <div className="relative flex flex-col items-center min-h-screen dark:text-white">
      <div className="fixed inset-0 bg-linear-to-b from-stone-50 to-stone-100 dark:from-stone-900 dark:to-stone-950 -z-10" />

      <div className="flex justify-between items-center py-4 px-3 w-full bg-linear-to-tr from-purple-500 to-purple-600 shadow-md dark:bg-black">
        <h1 className="text-3xl text-gray-100 font-bold">🌍 ProductB Radar</h1>
        <div
          onClick={toggleDark}
          className={`relative w-11 h-6 rounded-full border cursor-pointer transition-colors duration-200 flex items-center
    ${isDark ? "bg-purple-500 border-purple-500" : "bg-stone-200 border-stone-300"}`}
        >
          <div
            className={`absolute top-0.6 left-0.5 w-5 h-5 rounded-full bg-white flex items-center justify-center text-xs transition-transform duration-200
    ${isDark ? "translate-x-4" : "translate-x-0"}`}
          >
            {isDark ? "☀️" : "🌙"}
          </div>
        </div>
      </div>
      <CardList />
    </div>
  );
}
