import Header from '../Headers/Header.jsx'
import { useParams, useNavigate } from 'react-router'
import { useEffect, useState } from 'react'
import { BarLoader } from 'react-spinners'
import './Categories.css'

const Categories = () => {
    const navigate = useNavigate()
    const [productsList, setProductsList] = useState([])
    const [searchText, setSearchText] = useState('')
    const { slug } = useParams()

    useEffect(() => {
        const productsList = async () => {
            const data = await fetch(`https://dummyjson.com/products/category/${slug}`)
            const product = await data.json()
            const formatData = product.products.map(item => {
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
        productsList()
    }, [slug])

    const finalList = productsList.filter(item =>
        item.title.toLowerCase().includes(searchText.toLowerCase())
    )

    const onAddClick = item => {
        const prod = JSON.parse(localStorage.getItem('cart'))
        console.log(prod)
        if (prod === null || prod.length == 0) {
            localStorage.setItem('cart', JSON.stringify([item]))
        }
        else {
            for (let i = 0; i < prod.length; i++) {
                if (prod[i].id === item.id) {
                    alert("Product already added to the cart")
                    return
                }
            }
            let updated = [...prod, item]
            console.log(updated)
            localStorage.setItem('cart', JSON.stringify(updated))
        }
        alert('Item Successfully Added in the Cart !!!')
    }

    return (
        <>
            <Header setSearchText={setSearchText} />
            <div className='category-container'>
                <h1 className='categories-head'>{slug.charAt(0).toUpperCase() + slug.slice(1)}</h1>
                <div className='product-list'>
                    {productsList.length === 0 ?
                        (<div className='spinner-cont'>
                            <BarLoader color="#D5B609" />
                        </div>)
                        :
                        finalList.map(item => {
                            return (
                                <div key={item.id} className='product-cont'>
                                    <div className='product-details'>
                                        <div>
                                            <img src={item.images} alt={item.title} className='product-image' onClick={() => navigate(`/product/${item.id}`)} />
                                        </div>
                                        <div>
                                            <p className='product-title' onClick={() => navigate(`/product/${item.id}`)}>{item.title}</p>
                                            <p className='product-desc' onClick={() => navigate(`/product/${item.id}`)}>{item.description.slice(0, 40)}...</p>
                                        </div>
                                    </div>
                                    <p className='product-price' onClick={() => navigate(`/product/${item.id}`)}>Price : ₹{Math.round(94 * item.price)}</p>
                                    <div className='rating-cont' onClick={() => navigate(`/product/${item.id}`)}>
                                        <p className='rating-value'>Rating: {item.rating}</p>
                                        <img src={`/Stars/${Math.floor(item.rating)}star.png`} alt={item.rating} className='rating-stars' />
                                    </div>
                                    <button type="button" className='cart-btn' onClick={() => onAddClick(item)}>Add to Cart</button>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default Categories