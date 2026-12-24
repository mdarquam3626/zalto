import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import Header from '../Headers/Header'
import './Cart.css'

const Cart = () => {
    const [cartList, setCartList] = useState(JSON.parse(localStorage.getItem('cart')))
    const [searchText, setSearchText] = useState('')
    const [totalPrice, setTotalPrice] = useState(0)
    const navigate = useNavigate()

    const removeCartItems = id => {
        const filterCart = cartList.filter(item => item.id != id)
        localStorage.setItem('cart', JSON.stringify(filterCart))
        setCartList(filterCart)
    }

    const filterCartList = (cartList!==null && cartList.length>0) && cartList.filter(
        item => item.title.toLowerCase().includes(searchText.toLowerCase())
    )
    
    const handleBuyAll = (cart) => {
        const currentDate = new Date()
        const orders = JSON.parse(localStorage.getItem('orders'))
        if(orders === null || orders.length === 0){
            cart = cart.map(item => {
                return {
                    ...item,
                    storeDate: currentDate.toDateString(),
                    storeTime: currentDate.toTimeString()
                }
            })
            localStorage.setItem('orders', JSON.stringify(cart))
            localStorage.removeItem('cart')
            setCartList([])
        }
        else{
            cart = cart.map(item => {
                return {
                    ...item,
                    storeDate: currentDate.toDateString(),
                    storeTime: currentDate.toTimeString()
                }
            })
            localStorage.setItem('orders', JSON.stringify([...cart, ...orders]))
            localStorage.removeItem('cart')
            setCartList([])
        }
        navigate('/order-placed')
    }

    const handleBuy = (item) => {
        const currentDate = new Date();
        const orders = JSON.parse(localStorage.getItem('orders'))
        if(orders === null || orders.length === 0){
            item = {...item, 
                storeDate: currentDate.toDateString(), 
                storeTime: currentDate.toTimeString()
            }
            const cart = cartList.filter(cartItem => cartItem.id !== item.id)
            localStorage.setItem('cart', JSON.stringify(cart))
            localStorage.setItem('orders', JSON.stringify([item]))
            setCartList(cart)
            navigate('/order-placed')
        }
        else{
            item = {...item, 
                storeDate: currentDate.toDateString(), 
                storeTime: currentDate.toTimeString()
            }
            const cart = cartList.filter(cartItem => cartItem.id !== item.id)
            localStorage.setItem('cart', JSON.stringify(cart))
            localStorage.setItem('orders', JSON.stringify([item, ...orders]))
            setCartList(cart)
            navigate('/order-placed')
        }
    }
    
    useEffect(() => {
        let total = 0
        if(cartList!=null && cartList.length>0){
            for (let i = 0; i < cartList.length; i++) {
                total += Math.round(94*cartList[i].price)
            }
        }
        setTotalPrice(total)
    }, [cartList])

    return (
        <>
            <Header setSearchText={setSearchText} />
            <div className='main-cart-cont'>
                {cartList === null || cartList.length === 0 ?
                    <div className='no-items-cont'>
                        <h1 className='no-items-head'>No Items Added in Cart!!!...</h1>
                    </div>
                    :
                    <div className='cart-container'>
                        <h1 className='cart-head'>Cart</h1>
                        {filterCartList.map(item =>
                            <div key={item.id} className='cart-items-cont'>
                                <img src={item.images} className='item-image' onClick={() => navigate(`/product/${item.id}`)} />
                                <div>
                                    <p className='item-title-head' onClick={() => navigate(`/product/${item.id}`)}>{item.title}</p>
                                    <p className='item-title-desc' onClick={() => navigate(`/product/${item.id}`)}>{item.description.slice(0, 70)}...</p>
                                    <p className='item-title-price' onClick={() => navigate(`/product/${item.id}`)}>Price : ₹{Math.round(94 * item.price)}</p>
                                    <div className='remove-btn-cont'>
                                        <button type="button" className='remove-btn' onClick={() => removeCartItems(item.id)}>Remove</button>
                                        <button type='button' className='buy-btn' onClick={() => handleBuy(item)}>Buy Now</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                }
            </div>
            {cartList!==null && cartList.length > 0 && 
                <div className="total-cont">
                    <div>
                        <p><span className='total-prop'>Total Item in Cart : </span> <span className='total-val'>{cartList.length}</span></p>
                        <p><span className='total-prop'>Total Price :</span> <span className='total-val'>₹ {totalPrice}</span></p>
                    </div>
                    <button type='button' className='buy-all-btn' onClick={() => handleBuyAll(cartList)}>Buy Now</button>
                </div>
            }
        </>
    )
}

export default Cart