import "./App.css";
import Navbar from "./Components/Navbar";
import data from "../Items/data.json";
import { useState} from "react";

function App() {
  const [darkmode, setDarkmode] = useState(false);
  
  const [extensionStates, setExtensionStates] = useState<Record<string, boolean>>(
    data.reduce((acc, item) => ({ ...acc, [item.name]: item.isActive }), {})
  );

  const toggleExtension = (extensionName: string) => {
    setExtensionStates((prev) => ({
      ...prev,
      [extensionName]: !prev[extensionName],
    }));
  };

  return (
    <>
      <Navbar darkmode={darkmode} setDarkmode={setDarkmode}/>
      {console.log(data)}
      <div className="container">
        <header className=" flex justify-between m-4 items-center">
          <h1 className={`font-bold text-2xl ${ darkmode ? "text-white": "text-black"}`}>Extensions List</h1>
          <div className="buttons flex gap-4">
            <button className={`${darkmode ? "bg-[#404363] text-white" : "bg-white text-black"} rounded-2xl px-3 py-1 border-2 border-red-500  cursor-pointer`}>
              All
            </button>
            <button className={`${darkmode ? "bg-[#404363] text-white" : "bg-white text-black"} rounded-2xl px-3 py-1 border-2 border-red-500  cursor-pointer`}>
              Active
            </button>
            <button className={`${darkmode ? "bg-[#404363] text-white" : "bg-white text-black"} rounded-2xl px-3 py-1 border-2 border-red-500  cursor-pointer`}>
              Inactive
            </button>
          </div>
        </header>
        <div className="extensions-list container flex flex-wrap justify-center">
          {data.map((item) => (
          <div key={item.name} className={`extension w-1/4 min-h-40 ${darkmode ? "bg-[#404363] text-white" : "bg-white text-black"} rounded-2xl p-4 m-4 shadow-md flex flex-col justify-between`}>
           
            <h2 className="font-bold">{item.name}</h2>
            <p>{item.description}</p>
            <div className="flex justify-between m-3">
              <button className={`${darkmode ? "bg-[#404363] text-white" : "bg-white text-black"} rounded-2xl px-3 py-1 border-2 border-red-500  cursor-pointer min-w-1/4`}>
                Remove
              </button>
              <button
                onClick={() => toggleExtension(item.name)}
                className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors duration-300 cursor-pointer mt-1
        ${extensionStates[item.name] ? "bg-blue-600" : "bg-gray-300"}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300
          ${extensionStates[item.name] ? "translate-x-5" : "translate-x-1"}`}
                />
              </button>
            </div>
          </div>
          ))};
        </div>
      </div>
    </>
  );
}

export default App;
