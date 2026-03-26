import { useState, useEffect } from "react";
import { apiFetch, type Updates } from "../services/api";

export default function CardList() {
  const [cards, setCards] = useState<Updates[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  // api call
  useEffect(() => {
    apiFetch().then((data) => {
      setCards(data);
      setLoading(false);
    });
  }, []);

  // cardlist button setting
  const toolList = (tool: string, src: string) => {
    return (
      <button
        className={`filter-btn ${activeFilters.includes(`${tool}`) ? "actif" : ""} `}
        onClick={() => toggleFilter(`${tool}`)}
      >
        <img src={src} alt={tool} className="w-20 h-18 object-contain" />
      </button>
    );
  };

  // filtered cards
  const filteredCards =
    activeFilters.length === 0
      ? cards
      : cards.filter((card) =>
          activeFilters.includes(card.source.toLocaleLowerCase()),
        );

  // toggle tools
  const toggleFilter = (tool: string) => {
    setActiveFilters((prev) =>
      prev.includes(tool) ? prev.filter((f) => f !== tool) : [...prev, tool],
    );
  };

  if (loading) return <span>Chargement...</span>;

  return (
    <div className="flex max-md:flex-col-reverse dark:text-slate-100">
      <div className="flex flex-col justify-center items-center max-w-6xl">
        <div className="flex flex-col items-center mt-10 mb-10">
          <h2 className="font-bold text-2xl text-stone-800 dark:text-slate-100">
            Changelog
          </h2>
          <p className="font-light">All your no-code updates, in one place.</p>
        </div>
        {filteredCards
          .sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
          )
          .map((item, index) => (
            <div className="flex flex-col max-w-4/5 w-full">
              <div className="flex items-center py-4 gap-2">
                <div
                  className="w-3 h-3 rounded-full bg-purple-600"
                  style={{ boxShadow: "0 0 8px 3px rgb(147 51 234 / 0.5)" }}
                />
                <h2 className="text-sm ">{item.date}</h2>
              </div>
              <div className="flex">
                <div className="w-px bg-gray-300 mr-10 ml-1.5 dark:bg-gray-600" />
                <div
                  key={index}
                  className="flex flex-col justify-between w-full p-3 bg-white border border-gray-300 rounded-md overflow-hidden shadow-lg hover:shadow-xl dark:bg-stone-800 dark:border-gray-700"
                >
                  <div className="flex items-center mb-2">
                    <img
                      src={item.image}
                      alt={item.source}
                      className="w-10 h-10 rounded-xl border-stone-400 p-1"
                    />
                    <div className="ml-2">
                      <h3 className="font-bold">{item.title}</h3>
                    </div>
                  </div>
                  <div className="mb-4">
                    <p>{item.description}</p>
                  </div>
                  <a
                    href={item.url}
                    className="text-purple-500 font-bold text-sm"
                  >
                    Learn more →
                  </a>
                </div>
              </div>
            </div>
          ))}
      </div>

      <div className="flex w-70 mt-10 gap-6 max-md:w-full">
        <div className="w-px h-full bg-stone-200 dark:bg-gray-600" />

        <div className="flex flex-col max-md:w-full">
          <h3 className="font-bold underline mb-4 max-md:text-center">Tools</h3>
          <div className="flex flex-col max-md:justify-center max-md:flex-row max-md:flex-wrap max-md:gap-2">
            <button
              className={`filter-btn ${activeFilters.length === 0 ? "actif" : ""} dark:bg-white dark:text-stone-800`}
              onClick={() => setActiveFilters([])}
            >
              All
            </button>
            {toolList("notion", "https://logo.svgcdn.com/logos/notion.png")}
            {toolList(
              "lovable",
              "https://lovable.dev/cdn-cgi/image/width=400,f=auto,fit=scale-down/img/logo/lovable-dark-png.png",
            )}
            {toolList(
              "figma",
              "https://images.icon-icons.com/2699/PNG/512/figma_logo_icon_171159.png",
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
