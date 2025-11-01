//import React from "react"

// <div id="parent">
//     <div id="child">
//         <h1>Iam h1 tag</h1>
//         <h2>Iam h1 tag</h1>
//     </div>
// </div>
// **In this case we can create element like this as below
//This is what happens internally
// ** 
//1st example answer
// const root = ReactDOM.createRoot(document.getElementById("root"));
// const parent = React.createElement("div",
//     { id: "parent" },
//     React.createElement("div",
//         { id: "child" },[
//         React.createElement("h1", {}, "Iam h1 tag"),React.createElement("h2",{},"Iam h2 tag"),
//         ])
// );

/*2nd example
<div id="parent">
//     <div id="child">
//         <h1>Iam h1 tag</h1>
//         <h2>Iam h1 tag</h1>
//     </div>
       <div id="child2">
            <h1>Iam h1 tag<h1>
            <h2>Iam h2 tag</h2>
       </div>
// </div>
*/
const root = ReactDOM.createRoot(document.getElementById("root"));//if you change the id="header"
//--in html then the only change you have to make here is change the root into header in only
//--the ReactDom.create inside it rest of the code remains the same
const parent = React.createElement("div",
    { id: "parent" }, [
    React.createElement("div",
        { id: "child" }, [
        React.createElement("h1", {}, "Iam h1 tag"), React.createElement("h2", {}, "Iam h2 tag"),
    ]),
    React.createElement("div",{id: "child2"},
        [React.createElement("h1",{},"Iam h1 tag"),React.createElement("h2",{},"Iam h2 tag")]
    )
]);

console.log(parent);
root.render(parent);


//sample code ...... const heading = React.createElement("h1",{id: "heading",xyz: "abc"},"Hello World From React!");
// console.log(heading);//object
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);