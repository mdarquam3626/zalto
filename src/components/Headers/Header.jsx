import './Header.css'
import { useNavigate } from 'react-router'
import {Link} from 'react-router'

const Header = props => {
    const {setSearchText} = props
    const navigate = useNavigate()

    const onSearch = (event) => {
        setSearchText(event.target.value)
    }

    return (
        <div className="header">
            <div className="logo" onClick={() => navigate('/')}>
                <img src="/favicon.svg" className="logo-img" alt="logo" />
                <h1 className="web-name">Zalto</h1>
            </div>
            <input type="search" placeholder='Search for products...' className='search-bar' onChange={onSearch}/>
            <div className="hyper-link">
                <Link to='/product' className='link-head'>Products</Link>
                <Link to='/cart' className='link-head'>Cart</Link>
                <Link to='/order-history' className='link-head'>Orders</Link>
                <Link to='/contact' className='link-head'>Contact Us</Link>
            </div>
        </div>
    )
}

export default Header