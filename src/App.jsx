// import React, { useState } from "react";

// const App = () => {
//   const [title, setTitle] = useState("");
//   const [detail, setDetail] = useState("");

//   const [task, setTask] = useState([]); //this is for add task in array

//   const HanldeForm = (e) => {
//     e.preventDefault();

//     const copyTask = [...task]; //this to collect all the task even have already
//     copyTask.push({ title, detail }); //push the data about title, detail
//     setTask(copyTask); //ye old data ke aage new data add kr dega
//     console.log(task);
//     console.log(copyTask);

//     localStorage.setItem("task", JSON.stringify(copyTask));

//     setTitle("");
//     setDetail("");
//   };

//   //delete note
//   const deleteNote = (idx) => {
//     const copyTask = [...task];
//     copyTask.splice(idx, 1);

//     setTask(copyTask);
//   };

//   return (
//     <div className="bg-black h-full lg:flex gap-6  text-white">
//       <div className="w-1/2 flex gap-6 flex-col p-8">
//         <h1 className="font-bold text-3xl ">Add Notes</h1>
//         <form
//           className=" flex w-full justify-between gap-6 flex-col"
//           onSubmit={(e) => {
//             HanldeForm(e);
//           }}
//         >
//           <input
//             type="text"
//             className="border p-2 rounded w-full bg-black font-bold "
//             placeholder="Enter Notes "
//             value={title}
//             onChange={(e) => {
//               setTitle(e.target.value);
//             }}
//           ></input>
//           <textarea
//             type="textarea"
//             className="border font-medium py-2 px-5  rounded w-full flex flex-row items-start h-32 bg-black"
//             placeholder="Add Details Here!"
//             value={detail}
//             onChange={(e) => {
//               setDetail(e.target.value);
//             }}
//           ></textarea>
//           <button className="active:bg-gray-50 active:scale-95 cursor-pointer border bg-white text-black font-bold rounded p-1 w-full">
//             Add Note
//           </button>
//         </form>
//       </div>

//       <div className="lg:w-1/2 h-full lg:border-l-2  p-8">
//         <h1 className="font-bold text-3xl text-white">Recent Notes</h1>
//         <div className=" flex flex-wrap gap-6 h-screen overflow-auto">
//           <div className="w-50 rounded h-60 bg-white  readOnly">
//             <h1 className="text-black font-bold text-lg">
//               This is heading like title
//             </h1>
//             <h3 className="text-black mt-3 text-medium">
//               This is full details about the above title or heading.
//             </h3>
//             <button className="relative top-49 left-4 w-42 rounded p-1 text-center active:bg-red-400 active:scale-95 cursor-pointer bg-red-500">
//               Delete
//             </button>
//           </div>
//           {task.map(function (elem, idx) {
//             return (
//               <div
//                 key={idx}
//                 className="relative w-50 rounded h-60 flex flex-col  bg-white
//                  text-black "
//               >
//                 <h1 className="text-center text-xl font-bold">{elem.title} </h1>
//                 <h3 className="ml-3 mt-2 font-medium text-gray-500 wrap">
//                   {" "}
//                   {elem.detail}
//                 </h3>
//                 <button
//                   onClick={() => {
//                     deleteNote(idx);
//                   }}
//                   className="absolute top-49 left-4 w-42 rounded p-1 text-center active:bg-red-400 active:scale-95 cursor-pointer bg-red-500"
//                 >
//                   Delete
//                 </button>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;


import React, { useState, useEffect } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);

  useEffect(() => {
    const storedTask = localStorage.getItem("task");
    if (storedTask) {
      setTask(JSON.parse(storedTask));
    }
  }, []);

  //this is for add task in array
  const HanldeForm = (e) => {
    e.preventDefault();
    const copyTask = [...task]; //this to collect all the task even have already
    copyTask.push({ title, detail }); //push the data about title, detail
    setTask(copyTask); //ye old data ke aage new data add kr dega
    console.log(task);
    console.log(copyTask);
    localStorage.setItem("task", JSON.stringify(copyTask));
    setTitle("");
    setDetail("");
  };

  //delete note
  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
    localStorage.setItem("task", JSON.stringify(copyTask));
  };

  return (
    <div className="bg-black h-full lg:flex gap-6 text-white">
      <div className="w-1/2 flex gap-6 flex-col p-8">
        <h1 className="font-bold text-3xl ">Add Notes</h1>
        <form
          className=" flex w-full justify-between gap-6 flex-col"
          onSubmit={(e) => {
            HanldeForm(e);
          }}
        >
          <input
            type="text"
            className="border p-2 rounded w-full bg-black font-bold "
            placeholder="Enter Notes "
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          ></input>
          <textarea
            type="textarea"
            className="border font-medium py-2 px-5 rounded w-full flex flex-row items-start h-32 bg-black"
            placeholder="Add Details Here!"
            value={detail}
            onChange={(e) => {
              setDetail(e.target.value);
            }}
          ></textarea>
          <button className="active:bg-gray-50 active:scale-95 cursor-pointer border bg-white text-black font-bold rounded p-1 w-full">
            {" "}
            Add Note{" "}
          </button>
        </form>
      </div>
      <div className="lg:w-1/2 h-full lg:border-l-2 p-8">
        <h1 className="font-bold text-3xl text-white">Recent Notes</h1>
        <div className=" flex flex-wrap gap-6 h-screen overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="relative w-50 rounded h-60 flex flex-col bg-white text-black "
              >
                <h1 className="text-center text-xl font-bold">{elem.title} </h1>
                <h3 className="ml-3 mt-2 font-medium text-gray-500 wrap">
                  {" "}
                  {elem.detail}{" "}
                </h3>
                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="absolute top-49 left-4 w-42 rounded p-1 text-center active:bg-red-400 active:scale-95 cursor-pointer bg-red-500"
                >
                  {" "}
                  Delete{" "}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;