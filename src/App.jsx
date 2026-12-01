// // import { useState } from 'react'
// // import heroImg from './assets/hero.png'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <section id="center">
// //         <div className="hero">
// //           <img src={heroImg} className="base" width="170" height="179" alt="" />
// //           <img src={reactLogo} className="framework" alt="React logo" />
// //           <img src={viteLogo} className="vite" alt="Vite logo" />
// //         </div>
// //         <div>
// //           <h1>Get started</h1>
// //           <p>
// //             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
// //           </p>
// //         </div>
// //         <button
// //           type="button"
// //           className="counter"
// //           onClick={() => setCount((count) => count + 1)}
// //         >
// //           Count is {count}
// //         </button>
// //       </section>

// //       <div className="ticks"></div>

// //       <section id="next-steps">
// //         <div id="docs">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#documentation-icon"></use>
// //           </svg>
// //           <h2>Documentation</h2>
// //           <p>Your questions, answered</p>
// //           <ul>
// //             <li>
// //               <a href="https://vite.dev/" target="_blank">
// //                 <img className="logo" src={viteLogo} alt="" />
// //                 Explore Vite
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://react.dev/" target="_blank">
// //                 <img className="button-icon" src={reactLogo} alt="" />
// //                 Learn more
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //         <div id="social">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#social-icon"></use>
// //           </svg>
// //           <h2>Connect with us</h2>
// //           <p>Join the Vite community</p>
// //           <ul>
// //             <li>
// //               <a href="https://github.com/vitejs/vite" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#github-icon"></use>
// //                 </svg>
// //                 GitHub
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://chat.vite.dev/" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#discord-icon"></use>
// //                 </svg>
// //                 Discord
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://x.com/vite_js" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#x-icon"></use>
// //                 </svg>
// //                 X.com
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://bsky.app/profile/vite.dev" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#bluesky-icon"></use>
// //                 </svg>
// //                 Bluesky
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //       </section>

// //       <div className="ticks"></div>
// //       <section id="spacer"></section>
// //     </>
// //   )
// // }

// // export default App






//           //  THIS IS MY FIRST REACT APP. I AM LEARNING REACT AND VITE. I AM EXCITED TO BUILD MORE PROJECTS USING REACT AND VITE.


// // function App() {
// //   const name = "Sonu";

// //   return (
// //     <div>
// //       <h1>Hello {name}!</h1>
// //       <p>Welcome to my first React application.</p>
// //       <p>This is an example of JSX.</p>
// //     </div>
// //   );
// // }

// // export default App;        


//                               // Second Practical 2
                              
// // import Header from "./Header";
// // import Footer from "./Footer";

// // function App() {
// //   return (
// //     <div>
// //       <Header />
// //       <p>Welcome to the homepage!</p>
// //       <Footer />
// //     </div>
// //   );
// // }

// // export default App;                              





//                   // PRACTICAL NUMBER THREE 3

// import StudentCard from "./StudentCard";

// function App() {
//   return (
//     <div>
//       <h1>Student List</h1>

//       <StudentCard
//         name="Aisha"
//         course="React JS"
//         marks={92}
//       />

//       <StudentCard
//         name="Rohan"
//         course="Node JS"
//         marks={85}
//       />

//       <StudentCard
//         name="Meera"
//         course="Python"
//         marks={78}
//       />
//     </div>
//   );
// }

// export default App;                  





//                   // PRACTICAL NUMBER FOUR 4
            
                  
// import Counter from "./Counter";

// function App() {
//   return (
//     <div>  
//       <h1>useState Practical</h1>                
//       <Counter />
//     </div>
//   );
// }

// export default App;



//                   //  PRACTICAL NUMBER FIVE 5

import Clock from "./Clock";

function App() {
  return (
    <div>
      <h1>useEffect Practical This somes under state management</h1>
      <Clock />
    </div>
  );
}

export default App;           



//                 //  PRACTICAL NUMBER SIX 6
            
                

// // import { useState } from "react";
// // import Child from "./Child";
// // function App() {
// //   const [username, setUsername] = useState("Sonu");
// // return(
// // <div>
// //   <h1>Prop Prilling Example</h1>
// //   <Child username={username} /> 

// // </div>
// // );
// // }
// // export default App; 



//               //  TO-DO LIST PRACTICAL 
//               import { useState } from "react";

// function App() {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const addTask = () => {
//     if (task.trim() === "") {
//       return;
//     }

//     setTasks([...tasks, task]);
//     setTask("");
//   };

//   const deleteTask = (index) => {
//     setTasks(tasks.filter((_, i) => i !== index));
//   };

//   return (
//     <div>
//       <h1>To-Do List</h1>

//       <input
//         type="text"
//         placeholder="Enter a task"
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />

//       <button onClick={addTask}>Add</button>

//       <ul>
//         {tasks.map((item, index) => (
//           <li key={index}>
//             {item}
//             <button onClick={() => deleteTask(index)}>
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;



                                                //  DROP DRILLING CONCEPT EXPLANINIG 

// function ComponentC(props) {
//   return <h2>Hello, {props.name}</h2>;
// }

// function ComponentB(props) {
//   return <ComponentC name={props.name} />;
// }

// function ComponentA(props) {
//   return <ComponentB name={props.name} />;
// }

// function App() {
//   return <ComponentA name="Sonu" />;
// }

// export default App;



                //  USEEFECT AND USESTATE PRACTICAL PERFORMING TOGRTEHR

// import { useState, useEffect } from "react";

// function App() {
//   const [message, setMessage] = useState("Loading...");

//   useEffect(() => {
//     setTimeout(() => {
//       setMessage("Data Loaded");
//     }, 1000);
//   }, []);

//   return <h1>{message}</h1>;
// }

// export default App;

// import { useEffect } from "react";

// function App() {

//   useEffect(() => {
//     console.log("Component loaded");
//   }, []);

//   return <h1>Hello React</h1>;
// }

// export default App;