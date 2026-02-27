import About from "./components/About";
import Body from "./components/Body";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Team from "./components/Team";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import { useState } from "react";
import Accordion from "./components/Accordion";
import Comments from "./components/comments/Comments";
import ImageSlider from "./components/image-slider/imageSlider";
import Pagination from "./components/pagination/Pagination";
import LiveChat from "./components/live-chat/LiveChat";
import SearchUi from "./components/search-ui/SearchUi";
import Clock from "./components/Clock";

function App() {
  const [lang, setLang] = useState("en");
  return (
    <div>
      <header className="justify-between text-2xl font-bold py-5 bg-black text-white text-center flex">
        Hello World!
        <nav className="p-2 m-2 w-96 justify-between text-lg">
          <a href="/" className="px-2">
            Home
          </a>
          <a href="/about" className="px-2">
            About
          </a>
          <a href="/search" className="px-2">
            Search
          </a>
          <a href="/clock" className="px-2">
            Clock
          </a>
          <a href="/team" className="px-2">
            Team
          </a>
          <a href="/accordion" className="px-2">
            Accordion
          </a>
          <a href="/comments" className="px-2">
            Comments
          </a>
          <a href="/image-slider" className="px-2">
            ImageSlider
          </a>
          <a href="/pagination" className="px-2">
            Pagination
          </a>
          <a href="/live-chat" className="px-2">
            LiveChat
          </a>
          <a href="/login" className="px-2">
            Login
          </a>
        </nav>
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          <option value="en" className="bg-black text-white">
            English
          </option>
          <option value="ar" className="bg-black text-white">
            Arabic
          </option>
          <option value="hi" className="bg-black text-white">
            Hindi
          </option>
          <option value="ru" className="bg-black text-white">
            Russian
          </option>
        </select>
      </header>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/team" element={<Team />} />
          </Route>
          <Route path="/accordion" element={<Accordion />} />
          <Route path="/comments" element={<Comments />} />
          <Route path="/login" element={<Login />} />
          <Route path="/image-slider" element={<ImageSlider />} />
          <Route path="/pagination" element={<Pagination />} />
          <Route path="/live-chat" element={<LiveChat />} />
          <Route path="/search" element={<SearchUi />} />
          <Route path="/clock" element={<Clock />} /> 
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
