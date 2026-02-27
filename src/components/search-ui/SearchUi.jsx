import { useEffect, useState } from "react";

const SearchUi = () => {
  const [results, setResults] = useState(null);
  const [text, setText] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [cache, setCache] = useState({});

  const fetchSuggestions = async () => {
    if (cache[text]) {
      setResults(json[1]);
      return;
    } else {
      const data = await fetch(
        "https://www.google.com/complete/search?client=firefox&q=" + text,
      );
      const json = await data.json();
      setResults(json[1]);
      cache[text] = json[1];
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchSuggestions(), 500);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div className="m-10">
      <input
        value={text}
        className="border border-black p-2 w-96"
        type="text"
        onChange={(e) => setText(e.target.value)}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => setShowSuggestions(false)}
      />
      {results && showSuggestions && (
        <ul className="p-2 border border-black w-96 ">
          {results.map((result, i) => (
            <li key={i} className="hover:bg-gray-200 cursor-pointer">
              {result}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchUi;
