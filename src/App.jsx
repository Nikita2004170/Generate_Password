import { useEffect, useRef, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useCallback } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [setnumber, setNumberAllowed]=useState(false);
  const [setcharacter, setCharacterAllowed]=useState(false);
  const [password, setPassword]=useState("");
  const passwordRef=useRef(null);
  const generatePassword=useCallback(()=>{
    let pass="";
    let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(setnumber){
      str+="0123456789";
    }
    if(setcharacter){
      str+="!@#$%^&*()_+~`|}{[]:;?><,./-=";
    }
for(let i=1;i<=length;i++){
  let char=str[Math.floor(Math.random()*str.length)];
  pass+=char;
}
setPassword(pass);
  },[length,setnumber,setcharacter]);

useEffect(()=>{
  generatePassword();
},[generatePassword,length,setnumber,setcharacter]);
const copyToClipboard=()=>{
  navigator.clipboard.writeText(password);
  passwordRef.current.select();
}
  return (
    <>
      <h1 className="text-3xl font-bold ">Generate Password</h1>
      <div>
        <input
          type="text"
          value={password}
          readOnly
          ref={passwordRef}
          className="border-2 border-gray-300 p-2 rounded-lg w-80 bg-amber-50 text-black"
          placeholder="Generated Password"
        />
        <button
        onClick={copyToClipboard}
         className=" bg-indigo-500 ml-4 text-white p-2 rounded-lg hover:bg-blue-600"
         >
          copy
        </button>
      </div>
      <div>
        <input
          type="range"
          min={6}
          max={20}
          value={length}
          onChange={
            (e) => setLength(e.target.value) // setting value in it
          }
          className="cursor-pointer"
          name=""
          id=""
        />
        <label htmlFor="length">Length {length}</label>
        <input 
        type="checkbox" 
        id="number" 
        name="number" 
        defaultChecked={setnumber}
        onChange={(pre)=>setNumberAllowed((prev)=>!prev)}
        className="ml-4" />
        <label htmlFor="number">Number</label>
        <input
          type="checkbox"
          id="character"
          name="character"
          defaultChecked={setcharacter}
        onChange={(pre)=>setCharacterAllowed((prev)=>!prev)}
          className="ml-4"
        />
        <label htmlFor="character">Character</label>
      </div>
    </>
  );
}

export default App;
