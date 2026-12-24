import Header from '../Headers/Header'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { BarLoader } from 'react-spinners'
import './Home.css'

const Home = () => {
    const [categoriesList, setCategories] = useState(null)
    const [searchText, setSearchText] = useState('')
    const navigate = useNavigate()
    useEffect(() => {
        const categories = async () => {
            const res = await fetch('https://dummyjson.com/products/categories')
            const data = await res.json()
            const formatData = data.map(item => ({
                slug: item.slug,
                name: item.name,
                url: item.url
            }))
            setCategories(formatData)
        }
        categories()
    }, [])

    const finalList = categoriesList ? categoriesList.filter(item =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
    ) : null

    return (
        <>
            <Header setSearchText={setSearchText} />
            <div className='home-cont'>
                <div className='hero-container'>
                    <div className='hero-sub-cont'>
                        <h1 className='hero-head'>Discover Luxury <br/> Experience Elegance</h1>
                        <p className='hero-para'>Elevate your lifestyle with premium products curated just for you. 
                            From timeless fashion to elegant home essentials, discover quality that speaks for itself.
                        </p>
                        <button className='explore-btn' onClick={() => navigate('/product')}>Explore Products</button>
                    </div>
                    <div>
                        <img src="/home/image.png" className='hero-img'/>
                    </div>
                </div>
                <div className='categories-sec'>
                    <h1 className='categ-head'>Categories</h1>
                    <p className='categories-desc'>Discover a world of carefully selected products across your favorite categories. Find everything you love, all in one place.</p>
                    <div className='category-cont'>
                        {finalList === null ? (
                            <div className='spinner-container'>
                                <BarLoader color="#0B0B0D" />
                            </div>
                        ) : (
                            finalList.map(item => {
                                return (
                                    <div key={item.slug} className='category-item' onClick={() => navigate(`/categories/${item.slug}`)}>
                                        <img src={`/categories/${item.slug}.png`} alt={item.slug} className='categ-img' />
                                        <p className='categ-para'>{item.name}</p>
                                    </div>
                                )
                            })
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home