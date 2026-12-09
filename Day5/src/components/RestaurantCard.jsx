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

export default RestaurantCard;