const root=ReactDOM.createRoot(document.getElementById("root"));

const parent=React.createElement("div",{id:"parent"},
    [React.createElement("div",{id:"child1"},[
        React.createElement("h1", {id:"heading1"} ,"Hello from React!!"),
        React.createElement("h2", {id:"heading2"} ,"Hello from React!!")
    ]),
    React.createElement("div",{id:"child2"},[
        React.createElement("h3", {id:"heading3"} ,"Hello from React!!"),
        React.createElement("h4", {id:"heading4"} ,"Hello from React!!")
    ])]
)

root.render(parent)