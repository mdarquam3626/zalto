import Header from "../Headers/Header"
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { BarLoader } from "react-spinners"
import './Products.css'

const Products = () => {
    const [productsList, setProductsList] = useState([])
    const [searchText, setSearchText] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        const products = async () => {
            const res = await fetch('https://dummyjson.com/products')
            const data = await res.json()
            const formatData = data.products.map(item => {
                return {
                    id: item.id,
                    title: item.title,
                    description: item.description,
                    price: item.price,
                    images: item.images[0],
                    rating: item.rating
                }
            })
            setProductsList(formatData)
        }
        products()
    }, [])

    const finalList = productsList.filter(item =>
        item.title.toLowerCase().includes(searchText.toLowerCase())
    )

    const onAddClick = item => {
        const prod = JSON.parse(localStorage.getItem('cart'))
        if (prod === null || prod.length == 0) {
            localStorage.setItem('cart', JSON.stringify([item]))
        }
        else {
            for (let i = 0; i < prod.length; i++) {
                if (prod[i].id === item.id) {
                    alert("Product Already Added to the Cart !!!")
                    return
                }
            }
            localStorage.setItem('cart', JSON.stringify([...prod, item]))
        }
        alert('Item Successfully Added in the Cart !!!')
    }

    return (
        <>
            <Header setSearchText={setSearchText} />
            <div className='category-container'>
                <h1 className='categories-name'>Products</h1>
                <div className='product-list'>
                    {productsList.length === 0 ?
                        (<div className='spinner-cont'>
                            <BarLoader color="#0B0B0D" />
                        </div>)
                        :
                        finalList.map(item => {
                            return (
                                <div key={item.id} className='product-cont' >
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
                                    <button type="button" className='cart-btn' onClick={() => onAddClick(item)}>Add to Cart</button>
                                </div>
                            )
                        })}
                </div>
            </div>
        </>
    )
}

export default Products