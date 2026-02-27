import { useState } from "react";
import AccordionItem from "./AccordionItem";

const data = [
  {
    title: "Accordion Item 1",
    body: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci eveniet sequi laboriosam deleniti sint exercitationem nihil, officia illum sunt maiores quidem autem soluta fugiat quasi aut corporis fugit aperiam ipsum!",
  },
  {
    title: "Accordion Item 2",
    body: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci eveniet sequi laboriosam deleniti sint exercitationem nihil, officia illum sunt maiores quidem autem soluta fugiat quasi aut corporis fugit aperiam ipsum!",
  },
  {
    title: "Accordion Item 3",
    body: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci eveniet sequi laboriosam deleniti sint exercitationem nihil, officia illum sunt maiores quidem autem soluta fugiat quasi aut corporis fugit aperiam ipsum!",
  },
];

const Accordion = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="w-[50%] m-auto mt-5 justify-center">
      {data.map((item, i) => (
        <AccordionItem
          key={i}
          title={item.title}
          body={item.body}
          isOpen={i == openIndex}
          setIsOpen={() => {
            i == openIndex ? setOpenIndex(null) : setOpenIndex(i);
          }}
        />
      ))}
    </div>
  );
};

export default Accordion;
