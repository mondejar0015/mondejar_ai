import { MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";
export default function App() {

  const [text, setText] = useState("Mondejar");
  const handleInputChange = (e) => {
    setText(e.target.value);
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(text);
    setText("");
  }
  const [theme, setTheme] = useState("dark");
  const handleThemeToggle = (e) => {
    e.preventDefault();
    setTheme (theme === "light" ? "dark" : "light");
  }  
  return (
    <div className={theme === "light" ? "bg-white text-black min-h-screen p-10" : "bg-gray-900 text-white min-h-screen p-10"}>
      <div className="flex flex-col items-center p-8 bg-blue-100 rounded-lg shadow-lg m-10 py-10 px-10">
        <input type="text" className="border border-black text-black bg-pink-50 px-5 py-5" value={text} onChange={handleInputChange} />
        <button className="bg-green-500 text-white px-4 py-2 rounded ml-4" onClick={handleSubmit}>Submit</button>
        <button className="p-2 bg-pink-200 ml-10"onClick={handleThemeToggle}>
          {theme === "light" ?
            <SunIcon/>
            :
            <MoonIcon/>
          }
        </button>
      </div>
    </div>
  );
}
