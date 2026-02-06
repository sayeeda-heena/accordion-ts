import React, {useState} from 'react';
import './index.css'

type AccordionItemData = {
  title: string;
  content: string;
};

type AccordionItemProps = {
  title: string;
  content: string;
  isOpen: boolean;
  onClick: () => void;
};

const AccordionItem: React.FC<AccordionItemProps> = ({title,content,isOpen,onClick}) => {
  return (
    <div className='border-b border-gray-300 bg-white rounded-lg shadow-2xl overflow-hidden'>
      <button onClick={onClick} className={`w-full px-5 py-3 cursor-pointer text-left flex justify-between 
      items-center text-gray-800 font-semibold hover:bg-gray-300 transition-colors ${isOpen ? "bg-gray-300" : "bg-white"}`}>
        <span>{title}</span>
        <span className='text-2xl font-bold text-gray-500 '>{isOpen ? "-" : "+"}</span>
      </button>
      <div className={`px-5 text-gray-600 bg-white text-sm transition-all duration-300 ease-in-out ${isOpen ? "max-h-40 py-3 opacity-100" : "max-h-0 py-0 opacity-0"} overflow-hidden `}>{content}</div>
      </div>
 );
};

const App: React.FC = () => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const items:AccordionItemData[] = [
    {
      title: "React",
      content: "React is a JavaScript library for building user interfaces (UI) with components and JSX."
    },
    {
      title: "JavaScript",
      content: "JavaScript is a programming language that can make web pages alive and interactive."
    },
    {
      title: "TypeScript",
      content: "TypeScript is a superset of JavaScript that adds types and supports future features."
    },

  ];

  const toggleAccordion = (index:number) => {
    if(openIndexes.includes(index)) {
      setOpenIndexes(openIndexes.filter((i) => i !== index))
    }else {
      setOpenIndexes([...openIndexes, index]);
    }
  };

  return (
    <div className='min-h-screen flex justify-center items-center p-4 bg-linear-to-tl from-gray-500 via-gray-600 to-gray-800'>
      <div className='w-full max-w-xl bg-white/50 backdrop-blur-2xl rounded-2xl shadow-2xl p-6 space-y-4'>
        <h2 className='text-3xl font-bold text-center text-gray-800 mb-6'>Accordion</h2>
         {items.map((item, index) => (
          <AccordionItem
          key={index} 
          title={item.title}
          content={item.content}
          isOpen={openIndexes.includes(index)}
          onClick={() => toggleAccordion(index)}>

          </AccordionItem>
         ))}

      </div>

    </div>
  );
};

export default App;
