// // // // // // // // // // // // // // import React from 'react';
// // // // // // // // // // // // // // import { useState } from 'react'
// // // // // // // // // // // // // // import { BrowserRouter, Routes, Route } from 'react-router-dom';
// // // // // // // // // // // // // // import Home from './Home';
// // // // // // // // // // // // // // import Contact from './contact';
// // // // // // // // // // // // // // import reactLogo from './assets/react.svg'
// // // // // // // // // // // // // // import viteLogo from '/vite.svg'
// // // // // // // // // // // // // // import './App.css'
// // // // // // // // // // // // // // import Singlecomponentform from './Singlecomponentform'
// // // // // // // // // // // // // // import Dynamic_cards from './dynamic_cards'
// // // // // // // // // // // // // // import Function_Component2 from './Function_Component2'


// // // // // // // // // // // // // // const Myimage =
// // // // // // // // // // // // // //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkKvjxJ_De5wQIUxCGciUw4271CNVWz29lBw&s";

// // // // // // // // // // // // // //   const Myimage2 =
// // // // // // // // // // // // // //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5t_Cys2uzYIe2tlij3w0MLaaA10tRP10mew&s";

// // // // // // // // // // // // // //   const Myimage3 = 
// // // // // // // // // // // // // //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZo6Pr7wrqpiFhD0yUoeIePrVOqU_yJ1Ey2Q&s";

// // // // // // // // // // // // // //      var Mycards = [
// // // // // // // // // // // // // //      {
// // // // // // // // // // // // // //        "image": Myimage,
// // // // // // // // // // // // // //        "Name": "Apple",
// // // // // // // // // // // // // //        "Color": "Red"
// // // // // // // // // // // // // //      },
// // // // // // // // // // // // // //     {

// // // // // // // // // // // // // //       "Name": "Orange",

// // // // // // // // // // // // // //      },
// // // // // // // // // // // // // //      {
// // // // // // // // // // // // // //          "image" : Myimage3,
// // // // // // // // // // // // // //         "Name" : "Kiwi",
// // // // // // // // // // // // // //         "Color" : "Green"
// // // // // // // // // // // // // //      },
// // // // // // // // // // // // // //    ];
// // // // // // // // // // // // // // function App(){
// // // // // // // // // // // // // //    const [count, setCount] = useState(0)

// // // // // // // // // // // // // //    return (
// // // // // // // // // // // // // //      <>
// // // // // // // // // // // // // //        <div>
// // // // // // // // // // // // // //         <a href="https://vite.dev" target="_blank">
// // // // // // // // // // // // // //           <img src={viteLogo} className="logo" alt="Vite logo" />
// // // // // // // // // // // // // //         </a>
// // // // // // // // // // // // // //         <a href="https://react.dev" target="_blank">
// // // // // // // // // // // // // //           <img src={reactLogo} className="logo react" alt="React logo" />
// // // // // // // // // // // // // //         </a>
// // // // // // // // // // // // // //       </div>
// // // // // // // // // // // // // //       <h1>Vite + React</h1>
// // // // // // // // // // // // // //       <div className="card">
// // // // // // // // // // // // // //         <button onClick={() => setCount((count) => count + 1)}>
// // // // // // // // // // // // // //           count is {count}
// // // // // // // // // // // // // //         </button>
// // // // // // // // // // // // // //         <p>
// // // // // // // // // // // // // //           Edit <code>src/App.jsx</code> and save to test HMR
// // // // // // // // // // // // // //         </p>
// // // // // // // // // // // // // //       </div>
// // // // // // // // // // // // // //       <p className="read-the-docs">
// // // // // // // // // // // // // //         Click on the Vite and React logos to learn more
// // // // // // // // // // // // // //       </p> 
// // // // // // // // // // // // //       {/* <Singlecomponentform/> */}
// // // // // // // // // // // // //       {/* <Dynamic_cards/> */}
// // // // // // // // // // // // //       {/* <Function_Component2 Data = {Mycards} /> */}

// // // // // // // // // // // // // //      </>
// // // // // // // // // // // // // //   )
// // // // // // // // // // // // // // }

// // // // // // // // // // // // // // export default App 
// // // // // // // // // // // // // // import React, {useEffect } from "react";

// // // // // // // // // // // // // //  function App() {
// // // // // // // // // // // // // //   const [name, setName] = useState("");   // form input
// // // // // // // // // // // // // //   const [submitted, setSubmitted] = useState(false); // track form submit
// // // // // // // // // // // // // //   const [count, setCount] = useState(0);  // track how many times executed

// // // // // // // // // // // // // //   // useEffect runs when submitted changes
// // // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // // //     if (submitted) {
// // // // // // // // // // // // // //       setCount((prev) => {
// // // // // // // // // // // // // //         const newCount = prev + 1;
// // // // // // // // // // // // // //         console.log(`Button executed ${newCount} times`); // log to console
// // // // // // // // // // // // // //         return newCount;
// // // // // // // // // // // // // //       });
// // // // // // // // // // // // // //       setSubmitted(false); // reset submission flag
// // // // // // // // // // // // // //     }
// // // // // // // // // // // // // //   }, [submitted]);

// // // // // // // // // // // // // //   const handleSubmit = (e) => {
// // // // // // // // // // // // // //     e.preventDefault();
// // // // // // // // // // // // // //     if (name.trim() === "") return;
// // // // // // // // // // // // // //     setSubmitted(true); // trigger useEffect
// // // // // // // // // // // // // //     setName(""); // clear input
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   return (
// // // // // // // // // // // // // //     <div style={{ textAlign: "center", marginTop: "50px" }}>
// // // // // // // // // // // // // //       <h1>Form with useEffect Only</h1>
// // // // // // // // // // // // // //       <form onSubmit={handleSubmit}>
// // // // // // // // // // // // // //         <input
// // // // // // // // // // // // // //           type="text"
// // // // // // // // // // // // // //           placeholder="Enter data"
// // // // // // // // // // // // // //           value={name}
// // // // // // // // // // // // // //           onChange={(e) => setName(e.target.value)}
// // // // // // // // // // // // // //           style={{ padding: "8px", fontSize: "16px" }}
// // // // // // // // // // // // // //         />
// // // // // // // // // // // // // //         <button type="submit" style={{ marginLeft: "10px", padding: "8px 16px" }}>
// // // // // // // // // // // // // //           Add Data
// // // // // // // // // // // // // //         </button>
// // // // // // // // // // // // // //       </form>

// // // // // // // // // // // // // //       <h2>Button executed: {count} times</h2>
// // // // // // // // // // // // // //     </div>
// // // // // // // // // // // // // //   );
// // // // // // // // // // // // // // }

// // // // // // // // // // // // // // export default App;
// // // // // // // // // // // // // // import React, { useState, useEffect } from "react";

// // // // // // // // // // // // // // const CarSearch = () => {
// // // // // // // // // // // // // //   // Initial list of car names
// // // // // // // // // // // // // //   const cars = [
// // // // // // // // // // // // // //     "Mercedes",
// // // // // // // // // // // // // //     "BMW",
// // // // // // // // // // // // // //     "Audi",
// // // // // // // // // // // // // //     "Tesla",
// // // // // // // // // // // // // //     "Toyota",
// // // // // // // // // // // // // //     "Honda",
// // // // // // // // // // // // // //     "Ford",
// // // // // // // // // // // // // //   ];

// // // // // // // // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // // // // // // // //   const [filteredCars, setFilteredCars] = useState(cars);

// // // // // // // // // // // // // //   // useEffect to filter cars whenever search changes
// // // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // // //     const results = cars.filter((car) =>
// // // // // // // // // // // // // //       car.toLowerCase().includes(search.toLowerCase())
// // // // // // // // // // // // // //     );
// // // // // // // // // // // // // //     setFilteredCars(results);
// // // // // // // // // // // // // //   }, [search]);

// // // // // // // // // // // // // //   return (
// // // // // // // // // // // // // //     <div style={{ textAlign: "center", padding: "20px" }}>
// // // // // // // // // // // // // //       {/* Search Bar */}
// // // // // // // // // // // // // //       <input
// // // // // // // // // // // // // //         type="text"
// // // // // // // // // // // // // //         placeholder="Search cars..."
// // // // // // // // // // // // // //         value={search}
// // // // // // // // // // // // // //         onChange={(e) => setSearch(e.target.value)}
// // // // // // // // // // // // // //         style={{
// // // // // // // // // // // // // //           padding: "10px",
// // // // // // // // // // // // // //           width: "60%",
// // // // // // // // // // // // // //           borderRadius: "8px",
// // // // // // // // // // // // // //           border: "1px solid #ccc",
// // // // // // // // // // // // // //           marginBottom: "20px",
// // // // // // // // // // // // // //           fontSize: "16px",
// // // // // // // // // // // // // //         }}
// // // // // // // // // // // // // //       />

// // // // // // // // // // // // // //       {/* Cards Section */}
// // // // // // // // // // // // // //       <div
// // // // // // // // // // // // // //         style={{
// // // // // // // // // // // // // //           display: "grid",
// // // // // // // // // // // // // //           gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
// // // // // // // // // // // // // //           gap: "15px",
// // // // // // // // // // // // // //           marginTop: "20px",
// // // // // // // // // // // // // //         }}
// // // // // // // // // // // // // //       >
// // // // // // // // // // // // // //         {filteredCars.map((car, index) => (
// // // // // // // // // // // // // //           <div
// // // // // // // // // // // // // //             key={index}
// // // // // // // // // // // // // //             style={{
// // // // // // // // // // // // // //               padding: "20px",
// // // // // // // // // // // // // //               background: "#f4f4f4",
// // // // // // // // // // // // // //               borderRadius: "12px",
// // // // // // // // // // // // // //               boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
// // // // // // // // // // // // // //               fontWeight: "bold",
// // // // // // // // // // // // // //               fontSize: "18px",
// // // // // // // // // // // // // //             }}
// // // // // // // // // // // // // //           >
// // // // // // // // // // // // // //             {car}
// // // // // // // // // // // // // //           </div>
// // // // // // // // // // // // // //         ))}
// // // // // // // // // // // // // //       </div>
// // // // // // // // // // // // // //     </div>
// // // // // // // // // // // // // //   );
// // // // // // // // // // // // // // };

// // // // // // // // // // // // // // export default CarSearch;

// // // // // // // // // // // // // // import React, { useState, useEffect } from "react";

// // // // // // // // // // // // // // export default function TodoApp() {
// // // // // // // // // // // // // //   const [task, setTask] = useState("");
// // // // // // // // // // // // // //   const [tasks, setTasks] = useState([]);
// // // // // // // // // // // // // //   const [editIndex, setEditIndex] = useState(null);

// // // // // // // // // // // // // //   // Save tasks to localStorage (so tasks persist after refresh)
// // // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // // //     const savedTasks = JSON.parse(localStorage.getItem("tasks"));
// // // // // // // // // // // // // //     if (savedTasks) {
// // // // // // // // // // // // // //       setTasks(savedTasks);
// // // // // // // // // // // // // //     }
// // // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // // //     localStorage.setItem("tasks", JSON.stringify(tasks));
// // // // // // // // // // // // // //   }, [tasks]);

// // // // // // // // // // // // // //   // Add or Update Task
// // // // // // // // // // // // // //   const handleAddTask = () => {
// // // // // // // // // // // // // //     if (!task.trim()) return;

// // // // // // // // // // // // // //     if (editIndex !== null) {
// // // // // // // // // // // // // //       const updatedTasks = [...tasks];
// // // // // // // // // // // // // //       updatedTasks[editIndex].text = task;
// // // // // // // // // // // // // //       setTasks(updatedTasks);
// // // // // // // // // // // // // //       setEditIndex(null);
// // // // // // // // // // // // // //     } else {
// // // // // // // // // // // // // //       setTasks([...tasks, { text: task, completed: false }]);
// // // // // // // // // // // // // //     }
// // // // // // // // // // // // // //     setTask("");
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   // Toggle Complete
// // // // // // // // // // // // // //   const toggleComplete = (index) => {
// // // // // // // // // // // // // //     const updatedTasks = [...tasks];
// // // // // // // // // // // // // //     updatedTasks[index].completed = !updatedTasks[index].completed;
// // // // // // // // // // // // // //     setTasks(updatedTasks);
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   // Delete Task
// // // // // // // // // // // // // //   const handleDelete = (index) => {
// // // // // // // // // // // // // //     const updatedTasks = tasks.filter((_, i) => i !== index);
// // // // // // // // // // // // // //     setTasks(updatedTasks);
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   // Edit Task
// // // // // // // // // // // // // //   const handleEdit = (index) => {
// // // // // // // // // // // // // //     setTask(tasks[index].text);
// // // // // // // // // // // // // //     setEditIndex(index);
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   return (
// // // // // // // // // // // // // //     <>
// // // // // // // // // // // // // //       <BrowserRouter>
// // // // // // // // // // // // // //           <Routes>
// // // // // // // // // // // // // //               <Route path = "/Home" element = {<Home />} />
// // // // // // // // // // // // // //               <Route path = "/Contact" element = {<Contact />} />
// // // // // // // // // // // // // //           </Routes>
// // // // // // // // // // // // // //       </BrowserRouter>
// // // // // // // // // // // // // //     </>
// // // // // // // // // // // // // //   )
// // // // // // // // // // // // // //  }
// // // // // // // // // // // // //     // <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
// // // // // // // // // // // // //     //   <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
// // // // // // // // // // // // //     //     <h1 className="text-2xl font-bold text-center mb-4">✅ Todo List</h1>

// // // // // // // // // // // // //     //     <div className="flex gap-2 mb-4">
// // // // // // // // // // // // //     //       <input
// // // // // // // // // // // // //     //         type="text"
// // // // // // // // // // // // //     //         value={task}
// // // // // // // // // // // // //     //         onChange={(e) => setTask(e.target.value)}
// // // // // // // // // // // // //     //         className="border rounded-lg px-3 py-2 flex-1"
// // // // // // // // // // // // //     //         placeholder="Enter a task..."
// // // // // // // // // // // // //     //       />
// // // // // // // // // // // // //     //       <button
// // // // // // // // // // // // //     //         onClick={handleAddTask}
// // // // // // // // // // // // //     //         className="bg-blue-500 text-white px-4 py-2 rounded-lg"
// // // // // // // // // // // // //     //       >
// // // // // // // // // // // // //     //         {editIndex !== null ? "Update" : "Add"}
// // // // // // // // // // // // //     //       </button>
// // // // // // // // // // // // //     //     </div>

// // // // // // // // // // // // //     //     <ul>
// // // // // // // // // // // // //     //       {tasks.map((t, index) => (
// // // // // // // // // // // // //     //         <li
// // // // // // // // // // // // //     //           key={index}
// // // // // // // // // // // // //     //           className="flex justify-between items-center bg-gray-50 p-2 rounded-lg mb-2"
// // // // // // // // // // // // //     //         >
// // // // // // // // // // // // //     //           <div className="flex items-center gap-2">
// // // // // // // // // // // // //     //             <input
// // // // // // // // // // // // //     //               type="checkbox"
// // // // // // // // // // // // //     //               checked={t.completed}
// // // // // // // // // // // // //     //               onChange={() => toggleComplete(index)}
// // // // // // // // // // // // //     //             />
// // // // // // // // // // // // //     //             <span
// // // // // // // // // // // // //     //               className={`${
// // // // // // // // // // // // //     //                 t.completed ? "line-through text-gray-500" : ""
// // // // // // // // // // // // //     //               }`}
// // // // // // // // // // // // //     //             >
// // // // // // // // // // // // //     //               {t.text}
// // // // // // // // // // // // //     //             </span>
// // // // // // // // // // // // //     //           </div>
// // // // // // // // // // // // //     //           <div className="flex gap-2">
// // // // // // // // // // // // //     //             <button
// // // // // // // // // // // // //     //               onClick={() => handleEdit(index)}
// // // // // // // // // // // // //     //               className="text-sm text-yellow-600"
// // // // // // // // // // // // //     //             >
// // // // // // // // // // // // //     //               Edit
// // // // // // // // // // // // //     //             </button>
// // // // // // // // // // // // //     //             <button
// // // // // // // // // // // // //     //               onClick={() => handleDelete(index)}
// // // // // // // // // // // // //     //               className="text-sm text-red-600"
// // // // // // // // // // // // //     //             >
// // // // // // // // // // // // //     //               Delete
// // // // // // // // // // // // //     //             </button>
// // // // // // // // // // // // //     //           </div>
// // // // // // // // // // // // //     //         </li>
// // // // // // // // // // // // //     //       ))}
// // // // // // // // // // // // //     //     </ul>
// // // // // // // // // // // // //     //   </div>
// // // // // // // // // // // // //     // </div>

// // // // // // // // // // // // // // import  { useState } from 'react';
// // // // // // // // // // // // // // import { BrowserRouter, Routes, Route } from 'react-router-dom';
// // // // // // // // // // // // // // import Home from './Home';
// // // // // // // // // // // // // // import Contact from './contact';
// // // // // // // // // // // // // // import Services from './Services';
// // // // // // // // // // // // // // import PageNotFound from './PageNotFound';
// // // // // // // // // // // // // // import './App.css'
// // // // // // // // // // // // // // import Header_component from './header_component';
// // // // // // // // // // // // // // import Adddata from './Adddata';
// // // // // // // // // // // // // // import Viewdata from './Viewdata';

// // // // // // // // // // // // // // function App() {
// // // // // // // // // // // // // //   return (
// // // // // // // // // // // // // //     <>
// // // // // // // // // // // // // //       <BrowserRouter>
// // // // // // // // // // // // // //         <Routes>
// // // // // // // // // // // // // //           {/* <Route path="/home" element={<Home />} /> */}
// // // // // // // // // // // // // //           <Route path = "/" element={<Home />} /> 
// // // // // // // // // // // // // //           <Route path = "/contact" element={<Contact />} />
// // // // // // // // // // // // // //           <Route path = "/services" element={<Services />} />
// // // // // // // // // // // // // //           <Route path = "*" element = {<PageNotFound />} />
// // // // // // // // // // // // // //         </Routes>
// // // // // // // // // // // // // //       </BrowserRouter>
// // // // // // // // // // // // // //     </>
// // // // // // // // // // // // // //   );
// // // // // // // // // // // // // // }

// // // // // // // // // // // // // // function App(){
// // // // // // // // // // // // // //   const [Imagepath,setImagepath]=useState(null)
// // // // // // // // // // // // // //   const GetData = (event)=>{
// // // // // // // // // // // // // //     const file=event.target.files[0]
// // // // // // // // // // // // // //     const path=URL.createObjectURL(file)
// // // // // // // // // // // // // //     setImagepath(path)
// // // // // // // // // // // // // //      const reader = new FileReader()
// // // // // // // // // // // // // //     reader.readAsDataURL(file)
// // // // // // // // // // // // // //     // reader.onload= () =>{
// // // // // // // // // // // // // //     // //   setImagePath(reader.result)
// // // // // // // // // // // // // //     // console.log(reader.result);
// // // // // // // // // // // // // //     // }


// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // //   return(
// // // // // // // // // // // // // //     <>
// // // // // // // // // // // // // //         {/* <input type="file" onChange={(event)=> GetData(event)}/>
// // // // // // // // // // // // // //         {
// // // // // // // // // // // // // //           Imagepath && <img className="myimage" src={Imagepath} alt ="Image Cracked"/>
// // // // // // // // // // // // // //         } */}
// // // // // // // // // // // // // //         <Header_component/>
// // // // // // // // // // // // // //         <Adddata/>
// // // // // // // // // // // // // //         <Viewdata/>
// // // // // // // // // // // // // //     </>
// // // // // // // // // // // // // //   )
// // // // // // // // // // // // // // }

// // // // // // // // // // // // // // export default App

// import React, { useState } from 'react';
// import Header_component from './header_component';
// import Adddata from './Adddata';
// import Viewdata from './Viewdata';
// import { ProductProvider } from './ProductContext';


// function App() {
//   return (
//     <ProductProvider>
//       <Router>
//         <Header_component />
//         <Routes>
//           <Route path="/add-data" element={<Adddata />} />
//           <Route path="/view-data" element={<Viewdata />} />
//         </Routes>
//       </Router>
//     </ProductProvider>
//   );
// }

// export default App;
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// // import { ProductProvider } from './context/ProductContext';
// // import HeaderComponent from './components/HeaderComponent';
// // import AddData from './components/AddData';
// // import ViewData from './components/ViewData';
// import { ProductProvider } from './ProductContext';
// import AddData from './Adddata';
// import ViewData from './Viewdata';
// import Header_component from './header_component';
// import Adddata from './Adddata';
// import Viewdata from './Viewdata';
// // import HooksExample from './HooksExample';

// function App() {
//   return (
//     <ProductProvider>
//       <Router>
//         <Header_component />
//         <Routes>
//           <Route path="/add-data" element={<Adddata />} />
//           <Route path="/view-data" element={<Viewdata />} />
//         </Routes>
//       </Router>

//     </ProductProvider>

//   );
// }

// export default App;



// // // // // // // // // // // // // import React from "react";
// // // // // // // // // // // // // import ChildComponent from "./ChildComponent";

// // // // // // // // // // // // // function App() {
// // // // // // // // // // // // //   const student = {
// // // // // // // // // // // // //     name: "N TejaSree",
// // // // // // // // // // // // //     rollNumber: "23A91A05H2",
// // // // // // // // // // // // //     course: "ReactJS"
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <div style={{ textAlign: "center" }}>
// // // // // // // // // // // // //       <h1>Sharing Data Between Components</h1>
// // // // // // // // // // // // //       {/* Passing data to child component using props */}
// // // // // // // // // // // // //       <ChildComponent studentData={student} />
// // // // // // // // // // // // //     </div>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // }

// // // // // // // // // // // // // export default App;

// // // // // // // // // // // import React from "react";
// // // // // // // // // // // // Function Component
// // // // // // // // // // // function Header() {
// // // // // // // // // // //   return (
// // // // // // // // // // //     <header style={{ background: "#e377f3ff", padding: "20px", color: "white" }}>
// // // // // // // // // // //       <h1>Welcome ,This my new Website!</h1>
// // // // // // // // // // //     </header>
// // // // // // // // // // //   );
// // // // // // // // // // // }
// // // // // // // // // // // // Class Component
// // // // // // // // // // // class Footer extends React.Component {
// // // // // // // // // // //   render() {
// // // // // // // // // // //     return (
// // // // // // // // // // //       <footer style={{ background: "#333", padding: "10px", color: "white" }}>
// // // // // // // // // // //         <p>&copy; {new Date().getFullYear()} My Website. All rights reserved.</p>
// // // // // // // // // // //       </footer>
// // // // // // // // // // //     );
// // // // // // // // // // //   }
// // // // // // // // // // // }
// // // // // // // // // // // // Main Component that nests Header and Footer
// // // // // // // // // // // function App() {
// // // // // // // // // // //   return (
// // // // // // // // // // //     <div>
// // // // // // // // // // //       <Header />
// // // // // // // // // // //       <main style={{ padding: "20px" }}>
// // // // // // // // // // //         <h2>About Us</h2>
// // // // // // // // // // //         <p>
// // // // // // // // // // //           This demonstrates the concept of embedding both a function component and a class component within a single parent component.
// // // // // // // // // // //         </p>
// // // // // // // // // // //       </main>
// // // // // // // // // // //       <Footer />
// // // // // // // // // // //     </div>
// // // // // // // // // // //   );
// // // // // // // // // // // }
// // // // // // // // // // // export default App;

// // // // // // // // // // // import React, { useState } from 'react';
// // // // // // // // // // // import Message from './Message';
// // // // // // // // // // // function App() {
// // // // // // // // // // //   return (
// // // // // // // // // // //     <div>
// // // // // // // // // // //       <h1>Props and State</h1>
// // // // // // // // // // //       {/* Passing prop to child component */}
// // // // // // // // // // //       <Message text="Hello from Parent Component!" />
// // // // // // // // // // //     </div>
// // // // // // // // // // //   );
// // // // // // // // // // // }
// // // // // // // // // // // export default App;


// // // // // // // // // // import React, { useState } from "react";
// // // // // // // // // // import "./App.css";       // CSS file
// // // // // // // // // // import "/App.scss";

// // // // // // // // // // function App() {
// // // // // // // // // //   const [fruits] = useState(["Apple", "Banana", "Mango", "Orange"]);
// // // // // // // // // //   return (
// // // // // // // // // //     <div className="container">
// // // // // // // // // //       <h1 className="title">Fruits List</h1>
// // // // // // // // // //       <ul className="fruit-list">
// // // // // // // // // //         {fruits.map((fruit, index) => (
// // // // // // // // // //           <li key={index} className="fruit-item">{fruit}</li>
// // // // // // // // // //         ))}
// // // // // // // // // //       </ul>
// // // // // // // // // //     </div>
// // // // // // // // // //   );
// // // // // // // // // // }
// // // // // // // // // // export default App;



// // // // // // // // // // import React from 'react';
// // // // // // // // // // import './App.css';
// // // // // // // // // // import './App.scss';

// // // // // // // // // // function App() {
// // // // // // // // // //   return (
// // // // // // // // // //     <ul className="fruit-list">
// // // // // // // // // //       <li className="fruit-item">Apple</li>
// // // // // // // // // //       <li className="fruit-item">Banana</li>
// // // // // // // // // //       <li className="fruit-item">Mango</li>
// // // // // // // // // //     </ul>
// // // // // // // // // //   );
// // // // // // // // // // }

// // // // // // // // // // export default App;

// // // // // // // // // import React from "react";
// // // // // // // // // import "./App.css";  // Basic layout styling
// // // // // // // // // import "./App.scss"; // Fruit list styling

// // // // // // // // // function App() {
// // // // // // // // //   return (
// // // // // // // // //     <div className="container">
// // // // // // // // //       <h1>My Fruit List</h1>
// // // // // // // // //       <ul className="fruit-list">
// // // // // // // // //         <li className="fruit-item"> Apple</li>
// // // // // // // // //         <li className="fruit-item"> Banana</li>
// // // // // // // // //         <li className="fruit-item"> Mango</li>
// // // // // // // // //         <li className="fruit-item"> Grapes</li>
// // // // // // // // //       </ul>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // export default App;

// // // // // // // // import React, { useState } from 'react';
// // // // // // // // import './App.css';
// // // // // // // // function App() {
// // // // // // // //   const [message, setMessage] = useState("Click the button to respond!");
// // // // // // // //   // Event handler function
// // // // // // // //   const handleClick = () => {
// // // // // // // //     alert("Button Clicked!");
// // // // // // // //     setMessage("You clicked the button!");
// // // // // // // //   }
// // // // // // // //   return (
// // // // // // // //     <div className="App">
// // // // // // // //       <h1>Event Handling </h1>
// // // // // // // //       <p>{message}</p>
// // // // // // // //       <button onClick={handleClick}>Click the Button</button>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }
// // // // // // // // export default App;

// // // // // // // import React, { useState } from 'react';
// // // // // // // function App() {
// // // // // // //   const [isLoggedIn, setIsLoggedIn] = useState(false);
// // // // // // //   const handleLogin = () => setIsLoggedIn(true);
// // // // // // //   const handleLogout = () => setIsLoggedIn(false);
// // // // // // //   return (
// // // // // // //     <div style={{ textAlign: 'center', marginTop: '50px' }}>
// // // // // // //       {isLoggedIn ? (
// // // // // // //         <>
// // // // // // //           <h1>Welcome Back !</h1>
// // // // // // //           <button onClick={handleLogout}>Logout</button>
// // // // // // //         </>
// // // // // // //       ) : (
// // // // // // //         <>
// // // // // // //           <h1> Sign In Here !</h1>
// // // // // // //           <button onClick={handleLogin}>Login</button>
// // // // // // //         </>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }
// // // // // // // export default App;

// // // // // // import React from 'react';
// // // // // // function App() {
// // // // // //   const fruits = ['Pink', 'Blue', 'Purple', 'Orange', 'Green'];
// // // // // //   return (
// // // // // //     <div style={{ textAlign: 'center', marginTop: '50px' }}>
// // // // // //       <h1>Colours List </h1>
// // // // // //       <ul style={{ listStylePosition: 'inside', padding: 0, textAlign: 'center' }}>
// // // // // //         {fruits.map((fruit, index) => (
// // // // // //           <li key={index} style={{ margin: '10px', fontSize: '20px' }}>
// // // // // //             {fruit}
// // // // // //           </li>
// // // // // //         ))}
// // // // // //       </ul>
// // // // // //     </div>
// // // // // //   );
// // // // // // }
// // // // // // export default App;

// // // // // import React, { useState } from 'react';
// // // // // function App() {
// // // // //   const [name, setName] = useState('');
// // // // //   const [gender, setGender] = useState('');
// // // // //   const [fruit, setFruit] = useState('');
// // // // //   const [accepted, setAccepted] = useState(false);
// // // // //   const [submittedData, setSubmittedData] = useState(null);
// // // // //   const handleSubmit = (e) => {
// // // // //     e.preventDefault();
// // // // //     setSubmittedData({ name, gender, fruit, accepted });
// // // // //   };
// // // // //   return (
// // // // //     <div style={{ textAlign: 'center', marginTop: '50px' }}>
// // // // //       <h1>React Form Example</h1>
// // // // //       <form onSubmit={handleSubmit}>
// // // // //         <div style={{ margin: '10px' }}>
// // // // //           <label>
// // // // //             Name:  
// // // // //             <input 
// // // // //               type="text" 
// // // // //               value={name}
// // // // //               onChange={(e) => setName(e.target.value)} 
// // // // //               required 
// // // // //               style={{ marginLeft: '10px' }}
// // // // //             />
// // // // //           </label>
// // // // //         </div>
// // // // //         <div style={{ margin: '10px' }}>
// // // // //           Gender:  
// // // // //           <label style={{ marginLeft: '10px' }}>
// // // // //             <input 
// // // // //               type="radio" 
// // // // //               name="gender" 
// // // // //               value="Male"
// // // // //               checked={gender === 'Male'}
// // // // //               onChange={(e) => setGender(e.target.value)}
// // // // //             /> Male
// // // // //           </label>
// // // // //           <label style={{ marginLeft: '10px' }}>
// // // // //             <input 
// // // // //               type="radio" 
// // // // //               name="gender" 
// // // // //               value="Female"
// // // // //               checked={gender === 'Female'}
// // // // //               onChange={(e) => setGender(e.target.value)}
// // // // //             /> Female
// // // // //           </label>
// // // // //         </div>
// // // // //         <div style={{ margin: '10px' }}>
// // // // //           Favorite Fruit:  
// // // // //           <select value={fruit} onChange={(e) => setFruit(e.target.value)} required style={{ marginLeft: '10px' }}>
// // // // //             <option value="">Select</option>
// // // // //             <option value="Apple">Apple</option>
// // // // //             <option value="Banana">Banana</option>
// // // // //             <option value="Mango">Mango</option>
// // // // //             <option value="Orange">Orange</option>
// // // // //           </select>
// // // // //         </div>
// // // // //         <div style={{ margin: '10px' }}>
// // // // //           <label>
// // // // //             <input 
// // // // //               type="checkbox" 
// // // // //               checked={accepted}
// // // // //               onChange={(e) => setAccepted(e.target.checked)}
// // // // //             /> I accept the terms and conditions
// // // // //           </label>
// // // // //         </div>
// // // // //         <button type="submit" style={{ marginTop: '10px' }}>Submit</button>
// // // // //       </form>
// // // // //       {submittedData && (
// // // // //         <div style={{ marginTop: '30px', fontSize: '18px' }}>
// // // // //           <h2>Submitted Data:</h2>
// // // // //           <p><strong>Name:</strong> {submittedData.name}</p>
// // // // //           <p><strong>Gender:</strong> {submittedData.gender}</p>
// // // // //           <p><strong>Favorite Fruit:</strong> {submittedData.fruit}</p>
// // // // //           <p><strong>Accepted Terms:</strong> {submittedData.accepted ? 'Yes' : 'No'}</p>
// // // // //         </div>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // }
// // // // // export default App;

// // // // import React, { useState } from 'react';

// // // // function App() {
// // // //   // Use a single state object for all form fields
// // // //   const [formData, setFormData] = useState({
// // // //     name: '',
// // // //     gender: '',
// // // //     fruit: '',
// // // //     accepted: false,
// // // //   });

// // // //   // Use state to store a list of all submissions
// // // //   const [submissions, setSubmissions] = useState([]);

// // // //   // A single handler to manage changes for all inputs
// // // //   const handleChange = (e) => {
// // // //     const { name, value, type, checked } = e.target;
// // // //     setFormData((prevData) => ({
// // // //       ...prevData,
// // // //       [name]: type === 'checkbox' ? checked : value,
// // // //     }));
// // // //   };

// // // //   const handleSubmit = (e) => {
// // // //     e.preventDefault();
// // // //     // Add the current form data to the submissions array
// // // //     setSubmissions((prevSubmissions) => [...prevSubmissions, formData]);

// // // //     // Reset the form for the next entry
// // // //     setFormData({
// // // //       name: '',
// // // //       gender: '',
// // // //       fruit: '',
// // // //       accepted: false,
// // // //     });
// // // //   };

// // // //   return (
// // // //     <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial, sans-serif' }}>
// // // //       <h1>React Form with Submission History</h1>
// // // //       <form
// // // //         onSubmit={handleSubmit}
// // // //         style={{
// // // //           maxWidth: '450px',
// // // //           margin: '20px auto',
// // // //           padding: '20px',
// // // //           border: '1px solid #ccc',
// // // //           borderRadius: '8px',
// // // //         }}
// // // //       >
// // // //         <div style={{ margin: '10px' }}>
// // // //           <label>
// // // //             Name:
// // // //             <input
// // // //               type="text"
// // // //               name="name" // The "name" attribute is key for the single handler
// // // //               value={formData.name}
// // // //               onChange={handleChange}
// // // //               required
// // // //               style={{ marginLeft: '10px' }}
// // // //             />
// // // //           </label>
// // // //         </div>
// // // //         <div style={{ margin: '10px' }}>
// // // //           Gender:
// // // //           <label style={{ marginLeft: '10px' }}>
// // // //             <input
// // // //               type="radio"
// // // //               name="gender"
// // // //               value="Male"
// // // //               checked={formData.gender === 'Male'}
// // // //               onChange={handleChange}
// // // //             /> Male
// // // //           </label>
// // // //           <label style={{ marginLeft: '10px' }}>
// // // //             <input
// // // //               type="radio"
// // // //               name="gender"
// // // //               value="Female"
// // // //               checked={formData.gender === 'Female'}
// // // //               onChange={handleChange}
// // // //             /> Female
// // // //           </label>
// // // //         </div>
// // // //         <div style={{ margin: '10px' }}>
// // // //           Favorite Fruit:
// // // //           <select name="fruit" value={formData.fruit} onChange={handleChange} required style={{ marginLeft: '10px' }}>
// // // //             <option value="">Select</option>
// // // //             <option value="Apple">Apple</option>
// // // //             <option value="Banana">Banana</option>
// // // //             <option value="Mango">Mango</option>
// // // //             <option value="Orange">Orange</option>
// // // //           </select>
// // // //         </div>
// // // //         <div style={{ margin: '10px' }}>
// // // //           <label>
// // // //             <input
// // // //               type="checkbox"
// // // //               name="accepted"
// // // //               checked={formData.accepted}
// // // //               onChange={handleChange}
// // // //             /> I accept the terms and conditions
// // // //           </label>
// // // //         </div>
// // // //         <button type="submit" style={{ marginTop: '10px' }}>Add Submission</button>
// // // //       </form>

// // // //       {/* --- Different Output Section --- */}
// // // //       {/* Conditionally render the table only if there are submissions */}
// // // //       {submissions.length > 0 && (
// // // //         <div style={{ marginTop: '30px' }}>
// // // //           <h2>Submission History:</h2>
// // // //           <table style={{ margin: 'auto', borderCollapse: 'collapse', width: '80%' }}>
// // // //             <thead>
// // // //               <tr style={{ backgroundColor: '#f2f2f2' }}>
// // // //                 <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
// // // //                 <th style={{ border: '1px solid #ddd', padding: '8px' }}>Gender</th>
// // // //                 <th style={{ border: '1px solid #ddd', padding: '8px' }}>Favorite Fruit</th>
// // // //                 <th style={{ border: '1px solid #ddd', padding: '8px' }}>Accepted Terms</th>
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody>
// // // //               {submissions.map((submission, index) => (
// // // //                 <tr key={index}>
// // // //                   <td style={{ border: '1px solid #ddd', padding: '8px' }}>{submission.name}</td>
// // // //                   <td style={{ border: '1-px solid #ddd', padding: '8px' }}>{submission.gender}</td>
// // // //                   <td style={{ border: '1px solid #ddd', padding: '8px' }}>{submission.fruit}</td>
// // // //                   <td style={{ border: '1px solid #ddd', padding: '8px' }}>{submission.accepted ? 'Yes' : 'No'}</td>
// // // //                 </tr>
// // // //               ))}
// // // //             </tbody>
// // // //           </table>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;

// // // import React from "react";
// // // // Corrected the import from "Browser Router" to "BrowserRouter"
// // // import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// // // // Components for different pages
// // // function Home() {
// // //   return <h2>Hello, This is Home Page</h2>;
// // // }

// // // function About() {
// // //   return <h2>Hey, This is the About Page</h2>;
// // // }

// // // function Contact() {
// // //   return <h2>This one is Contact Page</h2>;
// // // }

// // // function App() {
// // //   return (
// // //     <Router>
// // //       <div style={{ padding: "20px", fontFamily: "Arial" }}>
// // //         {/* Navigation Menu */}
// // //         <nav>
// // //           <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
// // //             <li>
// // //               <Link to="/">Home</Link>
// // //             </li>
// // //             <li>
// // //               <Link to="/about">About</Link>
// // //             </li>
// // //             <li>
// // //               <Link to="/contact">Contact</Link>
// // //             </li>
// // //           </ul>
// // //         </nav>

// // //         {/* Define Routes */}
// // //         <Routes>
// // //           <Route path="/" element={<Home />} />
// // //           <Route path="/about" element={<About />} />
// // //           <Route path="/contact" element={<Contact />} />
// // //         </Routes>
// // //       </div>
// // //     </Router>
// // //   );
// // // }

// // // export default App;

// // import React from 'react';
// // import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// // import ContactForm from './ContactForm';
// // import ThankYou from './ThankYou';

// // function App() {
// //   return (
// //     <Router>
// //       <h1>React-Routers</h1>
// //       <div style={{ padding: '20px', fontFamily: 'Arial' }}>
// //         <nav>
// //           <ul style={{ display: 'flex', gap: '20px', listStyle: 'none', padding: 0 }}>
// //             <li><Link to="/">Home</Link></li>
// //             <li><Link to="/contact">Contact Us</Link></li>
// //           </ul>
// //         </nav>
// //         <hr />

// //         <Routes>
// //           <Route path="/" element={<h2>Welcome Home! Click "Contact Us" to fill out the form.</h2>} />
// //           <Route path="/contact" element={<ContactForm />} />
// //           <Route path="/thank-you" element={<ThankYou />} />
// //         </Routes>
// //       </div>
// //     </Router>
// //   );
// // }

// // export default App;


// import React, { useState } from 'react';
// import { 
//   BrowserRouter as Router, 
//   Routes, 
//   Route, 
//   Link, 
//   useNavigate 
// } from 'react-router-dom';

// // --- Component for the Contact Form ---
// function ContactForm() {
//   const [name, setName] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     if (name.trim()) {
//       console.log('Form submitted with name:', name);
//       navigate('/thank-you'); 
//     } else {
//       alert('Please enter a name.');
//     }
//   };

//   return (
//     <div>
//       <h2>Contact Form</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name: </label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             style={{ marginLeft: '10px', padding: '5px' }}
//           />
//         </div>
//         <button type="submit" style={{ marginTop: '15px' }}>
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

// // --- Component for the Thank You Page ---
// function ThankYou() {
//   return (
//     <div>
//       <h2>✅ Thank You!</h2>
//       <p>Your form has been submitted successfully.</p>
//       <Link to="/">Return to Home</Link>
//     </div>
//   );
// }

// // --- Component for the new Services Page ---
// function Services() {
//   return (
//     <div>
//       <h2>Our Services</h2>
//       <p>We offer a variety of high-quality services to meet your needs.</p>
//       <ul>
//         <li>Web Development</li>
//         <li>Mobile App Development</li>
//         <li>Cloud Solutions</li>
//       </ul>
//     </div>
//   );
// }

// // --- Main App Component with Router Setup ---
// function App() {
//   return (
//     <Router>
//       <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '600px' }}>

//         <h1>React Router Example</h1>

//         <nav>
//           {/* A new "Services" link was added here */}
//           <ul style={{ display: 'flex', gap: '20px', listStyle: 'none', padding: 0 }}>
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/services">Services</Link></li>
//             <li><Link to="/contact">Contact Us</Link></li>
//           </ul>
//         </nav>
//         <hr />

//         {/* A new route for the Services page was added here */}
//         <Routes>
//           <Route path="/" element={<h2>Welcome Home! Click a link to navigate.</h2>} />
//           <Route path="/services" element={<Services />} />
//           <Route path="/contact" element={<ContactForm />} />
//           <Route path="/thank-you" element={<ThankYou />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React from "react";
// import ChildComponent from "./ChildComponent";
// function App() {
//   const student = {
//     name: "Sai Divya",
//     rollNumber: "23A91A05C4",
//     course: "ReactJS"
//   };
//   return (
//     <div style={{ textAlign: "center" }}>
//       <h1>Sharing Data Between Components</h1>
//       {/* Passing data to child component using props */}
//       <ChildComponent studentData={student} />
//     </div>
//   );
// }
// export default App;

// import React from "react";
// import Countera from "./Counter";
// // import CountUp from "react-countup";

// function App() {
//   return (
//     <>

//       {/* <Counter /> */}
//       {/* <h1> */}
//         <Countera />
//       {/* </h1> */}


//     </>
//   );
// }

// export default App;
// import React from 'react'
// import Tilty from 'react-tilty';
// import Image from  './assets/download.jpg';

// import React from 'react'
// import Confetti from 'react-confetti'
// import {PuffLoader} from 'react-loader-spinner'

// function App() {
//   return (

//     // <Confetti
//     // numberOfPieces={1000}
//     // wind={0.05}
//     // gravity={1}

      
//     // />
//     <PuffLoader
//     />

//   )
// }

// export default App

// 

import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import HeaderComponent from "./HeaderComponent";
// import AddData from "./AddData";
// import ViewData from "./ViewData";
// import { ProductProvider } from "./ProductContext";
// import ViewDetails from "./ViewDetails";
// import Counter from "./CountUp";
// import Tilt from "./Tilt";
// import Toast from "./Toast";
// import Spinner from "./Spinner";
// import Confit from "./Confit";
import Dashboard from "./Dashboard";
import Dashboard1 from "./Dashboard1";
import Dashboard2 from "./Dashboard2";
import Dashboard3 from "./Dashboard3";
import Dashboard4 from "./Dashboard4";
import Header from "./Header";
import './App.css'

const App = () => {
  return (
    // Uncomment this part when you want routing
    // <Router>
    //   <ProductProvider>
        
    //     <Routes>
    //       <Route path="/" element={<HeaderComponent />} />
    //       <Route path="/adddata" element={<AddData />} />
    //       <Route path="/viewdata" element={<ViewData />} />
    //       <Route path="/viewdata/:id" element={<ViewDetails />} />
    //     </Routes>
    //   </ProductProvider>
    // </Router>

    // For now, just showing your Counter
    // <Counter />  
    // <Tilt />
    // <Toast />
    // <Spinner />
    // <Confit />
    <>
    <Header />
    <div className="Parent">
      <div className="child1"><Dashboard /></div>
      <div className="child2"><Dashboard1 /></div>  
      <div className="child3"><Dashboard2 /></div> 
      <div className="child4"><Dashboard3 /></div> 
      <div className="child5"><Dashboard4 /></div> 
    </div>
    </>
    
  );
};

export default App;