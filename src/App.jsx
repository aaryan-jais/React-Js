
// // import Login, { Profile, Setting, Userkey } from "./UserComponent.jsx";

import User from "./User";



// // function App() {
// //     return (
// //         <div>
// //             <h1>Importing and Exporting Components</h1>
// //             <Login />
// //             <Profile />
// //             <Setting />  
// //             <h1>{Userkey}</h1>  

// //             </div>
// //     );
// // }
// // with jsx
// // function App() {
// //   const userName = "Anil Sidhu";
// //   let x = 20;
// //   let y = 30;

// //   return (
// //     <div>
// //       <h1>{userName}</h1>
// //       <h1>{10 + 20 + 30}</h1>
// //       <h1>{x * y}</h1>
// //       <button onClick={() => alert("Hello")}>Click</button>
// //     </div>
// //   );
// // }

// // without jsx
// // import { createElement } from "react";

// // function App() {
// //   return createElement(
// //     "div",
// //     { id: "rootDiv" },
// //     createElement("h1", { className: "heading" }, "Hello without JSX")
// //   );
// // }

// // import ToDo from "./ToDo";

// // function App() {
// //   return <ToDo />;
// // }
// // function App() {
// //   const name = "Anil Sidhu";
// //   let x = 10;
// //   let y = 20;
// //   const userObj = {
// //     name: "anil Sidhu",
// //     email: "anil@test.com",
// //     age: 29,
// //   };
// //   const userArray = ["sam", "peter", "bruce"];
// //   let path =
// // "https://hgtvhome.sndimg.com/content/dam/images/hgtv/fullset/2018/4/10/1/HBFB1406_180126_dog-on-rug_041.jpg.rend.hgtvcom.616.822.suffix/1523383802334.jpeg"
// //   function fruit() {
// //     return "Apple";
// //   }
// //   function sum(a,b) {
// //     return a+b;
// //   }
// //   function operation(a, b, op) {
// //     if (op == "+") {
// //       return a + b;
// //     } else if (op == "-") {
// //       return a - b;
// //     } else {
// //       return a * b;
// //     }
// //   }

// //   return (
// //     <div>
// //       <h1>JSX with Curly Braces</h1>
// // <h2>{name}</h2>
// //       <h1>{x + y}</h1>
// //       <h2>{fruit()}</h2>
// //        <h2>{sum(10,30)}</h2>
// //        <h1>{operation(20, 10, "-")}</h1>
// // <h1>{operation(20, 10, "+")}</h1>
// // <h1>{operation(20, 10, "")}</h1>
// //       <h2>{name ? name : "User not Found"}</h2>
// //       <h1>{userObj.name}</h1>
// //       <h1>{userObj.email}</h1>
// // <h1>{userObj.age}</h1>
// // <h1>{userArray[0]}</h1>
// //       <input type="text" value={name} id={name} />
// //       <br />
// //             <br />

// //       <img src={path} />




// //     </div>
// //   );
// // }
// // function App() {
// //   function callFun() {
// //     alert("Function called");
// //   }

// //   return (
// //     <div>
// //       <button onClick={callFun}>Click Me</button>
// //     </div>
// //   );
// // }

// // function App() {
// //     const fruit = () => {
// //     alert("Apple");
// //   };
// //   const fruits = (name) => {
// //     alert(name);
// //   };

// //   return (
// //     <div>
// //               <button onClick={fruit}>Click Me</button>

// //       <button onClick={() => fruits("Apple")}>Apple</button>
// //       <button onClick={() => fruits("Banana")}>Banana</button>
// //     </div>
// //   );
// // }
// // import { useState } from "react";
// // import User from "./User";
// // import College from "./College";
// // import Students from "./Students";
// import Wrapper from "./Wrapper";
// // import Counter from "./Counter.jsx";


// // function App() {
// //   const [fruit, setFruit] = useState("Apple");

// //   const handleFruit = () => {
// //     setFruit("Banana");
// //   };

// //   return (
// //     <div>
// //       <h1>State in React JS</h1>
// //       <h2>{fruit}</h2>
// //       <button onClick={handleFruit}>Change Fruit Name</button>
// //     </div>
// //   );
// // }
// // function App() {
// //   return (
// //     <div>
// //       <Counter />
// //     </div>
// //   );
// // }
// // function App(){

// //     const [display,setDisplay]= useState(true)
// //     return(
// //         <div>
// //       <h1>Toggle in React JS</h1>
// //             <button onClick={()=>{setDisplay(!display)}}>Toggle</button>


// //       {display ? <h1><User /></h1> : null}

// // </div>
// //     );
// // }
// // function App() {
// //   const [count, setCount] = useState(0);

// //   return (
// //     <div>
// //       <h1>{count}</h1>
// //       <button onClick={() => setCount(count + 1)}>Counter</button>

// //       {
// //         count === 0 ? <h1>Condition 0</h1>
// //         : count === 1 ? <h1>Condition 1</h1>
// //         : count === 2 ? <h1>Condition 2</h1>
// //         : count === 3 ? <h1>Condition 3</h1>
// //         : count === 4 ? <h1>Condition 4</h1>
// //         : <h1>Other Condition</h1>
// //       }
// //     </div>
// //   );
// // }

// //function App() {
// //     //     let name = "Anil";
// //     // let age = 29;
// //     // let email = "anil@test.com";
// //     let user = {
// //         name: "Anil",
// //         age: 29,
// //         email: "anil@test.com"
// //     };
// //     let user2 = {
// //         name: "peter",
// //         age: 22,
// //         email: "peter@test.com"
// //     };
// //     let user3 = {
// //         name: "vivek",
// //         age: 25,
// //         email: "vivek@test.com"
// //     };

// //     let colleges = ["IIT", "DU", "NIT"];
// //       const [student, setStudent] = useState();


// //     return (
// //         <div>
// //             <h1>Props in React JS</h1>
// //             {student && <Students name={student} />}
// //             <button onClick={() => setStudent("Bhaskar")}>Update Student</button>
// //             <College name={colleges[0]} />
// //             <College name={colleges[1]} />
// //             <College name={colleges[2]} />




// //             {/* <User name="Aaryan Raj" age={29} email="anil@test.com"  /> */}
// //             <User user={user} />
// //             <User user={user2} />

// //             <User user={user3} />


// //         </div>
// //     );
// // }
// // function App() {

// //     return (
// //         <div>
// //             <Wrapper color="Orange">
// //                 <h1>Hello Everyone</h1>
// //             </Wrapper>

// //             <Wrapper>
// //                 <h1>Hello Anil</h1>
// //             </Wrapper>

// //             <Wrapper>
// //                 <h1>Hello Admin</h1>
// //                 <h2 style={{ color: "Red" }}>Please Login</h2>
// //             </Wrapper>

// //             <User name="Anil Sidhu" />
// //             <User name="Sam" />
// //             <User name="Bhasker" />
// //             <User />
// //             <User />
// //         </div>
// //     )
// // }

// // export default App;

// import { useState } from "react";

// // function App() {
// //     const [val, setVal] = useState("Anil Sidhu");

// //     return (
// //         <div>
// //             <h1>Get Input Field Value</h1>
// //             <input
// //                 type="text"
// //                 value={val}
// //                 onChange={(event) => setVal(event.target.value)}
// //                 placeholder="Enter User Name"
// //             />
// //             <h1>{val}</h1>
// //             <button onClick={() => setVal("")}>Clear Value</button>

// //         </div>
// //     );
// // }
// function App() {
//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");
//   const [email, setEmail] = useState("");
//   return (
//     <div>
//       <h1>Controlled Component</h1>
//       <form action="" method="get">
//         <input
//           type="text"
//           value={name}
//           onChange={(event) => setName(event.target.value)}
//           placeholder="Enter Name"
//         />
//         <br />
//         <br />
//         <input
//           type="password"
//                     value={password}

//           onChange={(event) => setPassword(event.target.value)}
//           placeholder="Enter Password"
//         />
//         <br />
//         <br />
//         <input
//           type="text"
//                     value={email}

//           onChange={(event) => setEmail(event.target.value)}
//           placeholder="Enter Email"
//         />
//         <br />
//         <br />

//         <button>Submit</button>
//         <button
//           onClick={() => {
//             setName("");
//             setEmail("");
//             setPassword("");
//           }}
//         >
//           Clear
//         </button>

//         <h1>{name}</h1>
//         <h1>{password}</h1>
//         <h1>{email}</h1>
//       </form>
//     </div>
//   );
// }

// export default App;
// import Skills from "./Skills";

// function App() {
//   return (
//     <div>
//       <h1>Handle Checkbox in React JS</h1>
//       <Skills />
//     </div>
//   );
// }
// export default App;
// import { useState } from "react";

// function App() {
//     const [gender, setGender] = useState('female');
//     const [city, setCity] = useState("delhi");


//     return (
//         <div>
//             <h4>Select Gender</h4>

//             <input
//                 type="radio"
//                 name="gender"
//                 id="male"
//                 value="male"
//                 onChange={(e) => setGender(e.target.value)}
//                 checked={gender === "male"}
//             />
//             <label htmlFor="male">Male</label>

//             <input
//                 type="radio"
//                 name="gender"
//                 id="female"
//                 value="female"
//                 onChange={(e) => setGender(e.target.value)}
//                 checked={gender === "female"}
//             />
//             <label htmlFor="female">Female</label>
//             <br />
//             <br />

//             <h1>Selected Gender: {gender}</h1>

//             <h2>Select City</h2>

//             <select
//                 defaultValue="delhi"
//                 onChange={(e) => setCity(e.target.value)}
//             >
//                 <option value="noida">Noida</option>
//                 <option value="gurgaon">Gurgaon</option>
//                 <option value="delhi">Delhi</option>
//             </select>

//             <h1>Selected City: {city}</h1>


//         </div>

//     )
// }
// export default App;

function App() {


    const userData = [
        {
            name: "Anil",
            age: 29,
            email: "anil@test.com",
            id: 1,
        },
        {
            name: "Sam",
            age: 36,
            email: "sam@test.com",
            id: 2,
        },
        {
            name: "Peter",
            age: 20,
            email: "peter@test.com",
            id: 3,
        },
        {
            name: "Bruce",
            age: 50,
            email: "bruce@test.com",
            id: 4,
        },
    ];
    // return(
    // <div>
    //   <h1>Loop in JSX with Map Function</h1>

    //   <table border="1">
    //     <thead>
    //       <tr>
    //         <td>Id</td>
    //         <td>Name</td>
    //         <td>Email</td>
    //         <td>Age</td>
    //       </tr>
    //     </thead>
    //     <tbody>
    //       {
    //       userData.map((user) => {
    //         return (
    //           <tr key={user.id}> 
    //             <td>{user.id}</td>
    //             <td>{user.name}</td>
    //             <td>{user.email}</td>
    //             <td>{user.age}</td>
    //           </tr>
    //         );
    //       })
    //       }
    //     </tbody>
    //   </table>
    // </div>



    // )

    return (
        <div>
            <h1>Reuse Component in Loop</h1>
            {
                userData.map((user) => (
                    <div key={user.id}>
                        <User user={user} />                 
             </div>


                ))
            }
        </div>
    );

}

export default App;