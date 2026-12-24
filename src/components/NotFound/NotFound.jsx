import { useNavigate } from 'react-router'
import Header from '../Headers/Header'
import './NotFound.css'

const NotFound = () => {
    const navigate = useNavigate()

    return (
        <>
            <Header />
            <div className='not-found-cont'>
                <h1 className='not-found-head'>404 Not Found</h1>
                <img src={'/NotFoundImages.jpeg'} alt='Page Not Found' className='not-found-img' />
                <button onClick={() => navigate('/')} className='not-found-btn' >Back to Home</button>
            </div>
        </>
    )
}

export default NotFound