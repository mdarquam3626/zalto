import Header from '../Headers/Header.jsx'
import './OrderPlaced.css'
import {useNavigate} from 'react-router'

const OrderPlaced = () => {
    const Navigate = useNavigate();
    return (
        <>
            <Header/>
            <div className='order-placed-cont'>
                <img src="/order-placed.png" />
                <h1 className='order-head'>Order Placed Successfully !!!</h1>
                <p className='order-para'>Thank you for shopping with us. Your order has been placed successfully.</p>
                <button type='button' className='order-btn' onClick={()=> Navigate('/')}>Continue Shopping</button>
            </div>
        </>
    )
}

export default OrderPlaced;