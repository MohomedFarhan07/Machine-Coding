import React from "react";
import { LANG } from "../utils/langConstants";

const About = ({ lang }) => {
  
  return (
    <div>
      <div className="pt-3">
        <h1 className="font-bold text-2xl">{LANG[lang].title}</h1>
        <p>{LANG[lang].desc}</p>
      </div>
      <div className="pt-3">
        <h1 className="font-bold text-2xl">{LANG[lang].title2}</h1>
        <p>{LANG[lang].desc}</p>
      </div>
      <div className="pt-3">
        <h1 className="font-bold text-2xl">{LANG[lang].title3}</h1>
        <p>{LANG[lang].desc}</p>
      </div>
      <div className="pt-3">
        <h1 className="font-bold text-2xl">{LANG[lang].title4}</h1>
        <p>{LANG[lang].desc}</p>
      </div>
    </div>
  );
};

export default About;
