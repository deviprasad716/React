import React from 'react'
import ReactDOM from 'react-dom/client'

const restaurantData=[
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2024/6/10/79998ded-3b96-4a9e-a107-8feaa24e6bf6_c52df219-1e6e-47f7-acf0-005c1ef1daa7.jpg",
        name:"Udupi Grand",
        cuisine:"Pongal, SouthIndian",
        rating:2.5,
        deliveryTime:25,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2026/9/21/9e6c8ad0-26fd-4200-8e6e-7eb7c0aa014b_6f80cdbc-9082-49bd-b592-0efe48520373.jpg",
        name:"a2b",
        cuisine:"FullMeals, SouthIndian",
        rating:5,
        deliveryTime:30,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2026/3/3/cfeff220-99fc-4a02-b626-4f33b46abbaf_05f2c659-9b91-4148-b66a-2983d0380c58.png",
        name:"Upahaar",
        cuisine:"IdliVada, SouthIndian",
        rating:4.9,
        deliveryTime:12,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2025/5/1/df4f8284-f3bf-4c2d-8d6b-ac7ac2fcb531_9194e9a5-1aea-4e34-8350-eb48aafacfed.jpg",
        name:"CTR",
        cuisine:"Dosa, SouthIndian",
        rating:5,
        deliveryTime:50,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2026/7/27/4ee06ea5-3d3b-4c13-91df-875ee461d5f5_097a6de9-62ce-4bb5-9f29-a1e8104b0ee9.jpg",
        name:"Namma Mysore",
        cuisine:"Upma, SouthIndian",
        rating:3.5,
        deliveryTime:22,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2026/9/21/8482357f-ea76-40ba-aa89-b1bce233898c_77b3411f-7252-425c-957a-3dd9d1a1b3e0.jpg",
        name:"Deeksha Chats",
        cuisine:"PaniPuri, Snack",
        rating:5,
        deliveryTime:15,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/n5sb85dcxqjdkql8lhwv",
        name:"Deeksha Chats",
        cuisine:"MasalaPuri, Snack",
        rating:5,
        deliveryTime:15,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/hmmssmhw7ltyrsovfz7q",
        name:"Vadapav Adda",
        cuisine:"Snack, Noth Indian",
        rating:4.9,
        deliveryTime:9,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/7ea648e5b96ff8ddbf3d82e402f41f4a",
        name:"Pizza Hut",
        cuisine:"Pizza, Italian",
        rating:4.9,
        deliveryTime:22,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2025/8/12/7562fe53-16bc-4a03-9d52-1ba10a9ac120_e2da1bb7-4f36-443c-b62b-024312f6cc80.jpg",
        name:"Meghana Biriyani",
        cuisine:"PaneerBiriyani, NorthIndian",
        rating:4.8,
        deliveryTime:30,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2026/1/16/3016d48f-2095-46ae-a4c6-57e3bd3e47ab_0a27af7d-a0e7-4782-98c9-01a803e0e0dc.JPG",
        name:"Hoysala",
        cuisine:"VegPuloa, SouthIndian",
        rating:4,
        deliveryTime:45,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2024/6/10/79998ded-3b96-4a9e-a107-8feaa24e6bf6_c52df219-1e6e-47f7-acf0-005c1ef1daa7.jpg",
        name:"Udupi Grand",
        cuisine:"Pongal, SouthIndian",
        rating:2.5,
        deliveryTime:25,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2026/9/21/9e6c8ad0-26fd-4200-8e6e-7eb7c0aa014b_6f80cdbc-9082-49bd-b592-0efe48520373.jpg",
        name:"a2b",
        cuisine:"FullMeals, SouthIndian",
        rating:5,
        deliveryTime:30,
    },
    {
        img:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/FOOD_CATALOG/IMAGES/CMS/2026/3/3/cfeff220-99fc-4a02-b626-4f33b46abbaf_05f2c659-9b91-4148-b66a-2983d0380c58.png",
        name:"Upahaar",
        cuisine:"IdliVada, SouthIndian",
        rating:4.9,
        deliveryTime:12,
    },
]

const Header = () =>{
    return (
        <div className="header">
            <div className='logo-container'>
                <img className="logo" src="https://imgs.search.brave.com/6trSnZMhPkqCSMborVxNNQvbM7990-RQ1abBeqqCecg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZGVzaWduZXZvLmNv/bS9yZXMvdGVtcGxh/dGVzL3RodW1iX3Nt/YWxsL2Jyb3duLXBv/aW50ZXItYW5kLWRl/bGljaW91cy1idXJn/ZXIud2VicA" alt="logo"/>
            </div>
            <div className='nav-items'>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}

const RestaurantCard = (props) => {
    const resData=props.data;
    return (
        <div className='res-card'>
            <img src={resData.img} alt="res-logo" className='res-logo'/>
            <h3>{resData.name}</h3>
            <p>{resData.cuisine}</p>
            <p>{resData.deliveryTime} minutes</p>
            <h4>{resData.rating} Stars</h4>
        </div>
    )
}

const Body = () =>{
    return (
        <div className='body'>
            <div className='search'>
                <input type="text" placeholder='Search for dish or restaurant'/>
                <button>Search</button>
            </div>
            <div className='res-container'>
                {restaurantData.map((restaurantCard,index)=> <RestaurantCard key={index}data={restaurantCard}/>)}
            </div>
        </div>
    )
}

const Footer = () => {
    return (
        <></>
    )
}
const AppLayout = () =>{
    return (
        <div className="app">
            <Header />
            <Body />
            <Footer />
        </div>
    )
}
const root = ReactDOM.createRoot(document.getElementById("root"));


root.render(<AppLayout />)