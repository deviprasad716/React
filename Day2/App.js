import React from 'react'
import ReactDOM from 'react-dom/client'

const root=ReactDOM.createRoot(document.getElementById("root"));

const parent=React.createElement("div",{id:"parent"},
    [React.createElement("div",{id:"child1"},[
        React.createElement("h1", {id:"heading1"} ,"I am a h1 tag"),
        React.createElement("h2", {id:"heading2"} ,"I am a h2 tag")
    ]),
    React.createElement("div",{id:"child2"},[
        React.createElement("h3", {id:"heading3"} ,"I am a h3 tag"),
        React.createElement("h4", {id:"heading4"} ,"I am a h4 tag")
    ])]
)

root.render(parent)