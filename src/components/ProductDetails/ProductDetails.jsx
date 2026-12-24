import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { BarLoader } from 'react-spinners'
import Header from '../Headers/Header'
import './ProductDetails.css'

const ProductDetails = () => {
    const { id } = useParams()
    const [detailsList, setDetails] = useState(null)

    useEffect(() => {
        const productDetails = async () => {
            const res = await fetch(`https://dummyjson.com/products/${id}`)
            const data = await res.json()
            const formatData = {
                id: data.id,
                title: data.title,
                description: data.description,
                price: data.price,
                image: data.images[0],
                rating: data.rating,
                tags: data.tags,
                brand: data.brand,
                reviews: data.reviews
            }
            setDetails(formatData)
        }
        productDetails()
    }, [id])
    
    const onAddClick = () => {
        const prod = JSON.parse(localStorage.getItem('cart'))
        if(prod === null || prod.length == 0){
            localStorage.setItem('cart', JSON.stringify([detailsList]))
        }
        else{
            for(let i=0; i<prod.length; i++){
                if(prod[i].id === detailsList.id){
                    alert("Product already added to the cart")
                    return
                }
            }
            localStorage.setItem('cart', JSON.stringify([...prod, detailsList]))
        }
        alert('Item Successfully Added in the Cart !!!')
    }

    return (
        <>
            <Header />
            {detailsList === null ? 
                <div className='spinner-cont'>
                    <BarLoader color="#D5B609" /> 
                </div>
                :
                <div className='product-details-cont'>
                    <div className='product-container'>
                        <img src={detailsList.image} alt={detailsList.title} className='product-details-image' />
                        <div>
                            <h1 className='details-title'>{detailsList.title}</h1>
                            {detailsList.tags && detailsList.tags.length > 0 &&
                                <p className='tags-cont'>
                                    {detailsList.tags.map(item => <span key={item} className='details-tag'>#{item} </span>)}
                                </p>
                            }
                            <p className='details-brand'><span className='brand-text'>Brand</span> : {detailsList.brand}</p>
                            <hr />
                            <p className='details-desc'>{detailsList.description}</p>
                            <hr />
                            <p className='details-price'>Price : ₹{Math.round(94 * detailsList.price)}</p>
                            <div className='btn-cont'>
                                <button className='details-button' type='button' onClick={()=>onAddClick()}>Add to Cart</button>
                                <br />
                                <button className='details-button' type='button'>Buy Now</button>
                            </div>
                        </div>
                    </div>
                </div>}
        </>
    )
}

export default ProductDetails