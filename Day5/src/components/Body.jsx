import RestaurantCard from "./RestaurantCard";
import restaurantData from "../utils/mockData";
import {useState} from 'react';

const Body = () =>{

    const [listOfRestaurants,setListOfRestaurants] =useState(restaurantData)
    return (
        <div className='body'>
            <div className='filter'>
                <button className="filter-btn" onClick={
                    ()=>{
                        const filteredList=listOfRestaurants.filter((res)=>res.rating>4);
                        setListOfRestaurants(filteredList);
                    }
                    
                }>Top Rated Restuarants</button>
            </div>
            <div className='res-container'>
                {listOfRestaurants.map((restaurantCard,index)=> <RestaurantCard key={index}data={restaurantCard}/>)}
            </div>
        </div>
    )
}

export default Body;