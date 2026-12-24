import Header from "../Headers/Header"
import { useState } from "react"
import './OrderHistory.css'
import { useNavigate } from "react-router"

const Orders = () => {
    const [orderList, setOrderList] = useState(JSON.parse(localStorage.getItem('orders')))
    const [searchText, setSearchText] = useState('')
    const navigate = useNavigate()

    const filterOrderList = (orderList!==null && orderList.length>0) && orderList.filter(item => {
        return item.title.toLowerCase().includes(searchText.toLowerCase())
    })

    return (
        <>
            <Header setSearchText={setSearchText} />
            <div className="orders-cont">
                {(filterOrderList!==null && filterOrderList.length>0) ?
                    <div>
                        <h1 className="order-main-head">Your Orders</h1>
                        <p className="order-para">Total Orders Placed : {filterOrderList.length}</p>
                        <div className="orders-list">
                            {filterOrderList.map(item => {
                                return(    
                                    <div key={item.id} className='product-cont' onClick={() => navigate(`/product/${item.id}`)}>
                                        <div className="when-buy">
                                            <p>{item.storeDate}</p>
                                            <p>{item.storeTime.slice(0,8)}</p>
                                        </div>
                                        <div className="product-details">
                                            <div>
                                                <img src={item.images} alt={item.title} className='product-image' onClick={() => navigate(`/product/${item.id}`)} />
                                            </div>
                                            <div>
                                                <p className='product-title' onClick={() => navigate(`/product/${item.id}`)}>{item.title}</p>
                                                <p className='product-desc' onClick={() => navigate(`/product/${item.id}`)}>{item.description.slice(0, 30)}...</p>
                                            </div>
                                        </div>
                                        <p className='product-price' onClick={() => navigate(`/product/${item.id}`)}>Price : ₹{Math.round(94 * item.price)}</p>
                                        <div className='rating-cont' onClick={() => navigate(`/product/${item.id}`)}>
                                            <span className="rating-value">Rating : {item.rating}</span>
                                            <img src={`/Stars/${Math.floor(item.rating)}star.png`} alt={item.rating} className='rating-stars' />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                    :
                    <div>
                        <h1 className="no-orders-head">No Orders Placed Yet !!!</h1>
                    </div>
                }
            </div>
        </>
    )
}

export default Orders;