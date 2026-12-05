import React from 'react'
import ReactDOM from 'react-dom/client'

const root = ReactDOM.createRoot(document.getElementById("root"));

const elem=<span>React Element</span>
//React Element

const title = (<h1>{elem} I am Title Element</h1>)

//React Component
const Heading = () => {
    return <h2>I am Heading Component!!</h2>
}

//React Component Composition -> Rendering React Element or JS Object inside JSX using curly brackets and A React Component

const Header = () =>{
    return (
        <header>
            {title}
            <Heading />
        </header>
    )
}

root.render(<Header />);