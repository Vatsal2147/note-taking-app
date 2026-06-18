import React, { useState } from "react";
import './index.css';
import { X } from "lucide-react";

function App() {
  

  const [title, settitle] = useState("");
  const [details, setdetails] =useState("");
  const [task, setTask] = useState([]);


  const submitHandler = (e) => {
    e.preventDefault();

    let copyTask = [...task];
    copyTask.push({title, details})
    
    setTask(copyTask);
    settitle('');
    setdetails('');
  };

  const deleteNote=(idx)=>{
    
    const delNote = [...task];
    delNote.splice(idx,1);
    setTask(delNote);

    
  }
  return (
    <div className="bg-black h-screen text-white lg:flex justify-center">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-4 p-10 lg:w-1/2 flex-col items-start gap-4 text-white"
      >
        <h1 className=" font-bold text-3xl ">Add Notes</h1>
        
        <input
          value={title}
          onChange={(e)=>{
            settitle(e.target.value);
            
          }}
          type="text"
          placeholder="Enter notes heading"
          className="font-medium w-full outline-none px-4 py-2 border-2 rounded-md"
        />
        <textarea
          value={details}
          onChange={(e)=>{
            setdetails(e.target.value);
          }}
          type="text"
          placeholder="Enter details"
          name=""
          id=""
          className="font-medium w-full outline-none h-40 px-4 py-2 border-2 rounded-xl "
        ></textarea>
        <button className="active:scale-95 font-bold cursor-pointer w-full h-10 bg-amber-300 text-black px-5 py-2 rounded-md">
          {" "}
          Add Note
        </button>
      </form>
      <div className=" p-10  lg:w-1/2 h-full lg:border-2">
        <h1 className="text-center text-3xl font-bold">Your Notes</h1>
        <br></br>
        <div className="flex gap-5 h-full overflow-auto flex-wrap justify-start items-start">
            {task.map(function(elem,idx ){
              return(
                 <div key={idx} className="overflow-hidden relative p-3 h-52 w-40 rounded-2xl bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] text-black">
                  <h2 onClick={()=>{
                     deleteNote(idx);
                  }} className='active:scale-90 absolute top-6 right-1 bg-red-500 rounded-full cursor-pointer'><X/></h2>
                  <h3 className="font-medium text-xl leading-tight break-all px-2.5 py-4">{elem.title}</h3>
                  <p className="text-gray-500 break-all text-sm leading-tight px-2 ">{elem.details}</p>
                  
                  </div>
              )
            })}
          
        </div>
      </div>
    </div>
  );
}

export default App;
