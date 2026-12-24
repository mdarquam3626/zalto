import { BrowserRouter, Route, Routes } from 'react-router'
import Home from "./components/Home/Home"
import Categories from "./components/Categories/Categories"
import Products from "./components/Products/Products"
import ProductDetails from './components/ProductDetails/ProductDetails'
import Cart from './components/Cart/Cart'
import OrderPlaced from './components/OrderPlaced/OrderPlaced'
import OrderHistory from './components/OrderHistory/OrderHistory'
import Contact from './components/Contact/Contact'
import NotFound from './components/NotFound/NotFound'

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home/>} />
                <Route path='/categories/:slug' element={<Categories />} /> 
                <Route path='/product' element={<Products />} />
                <Route path='/product/:id' element={<ProductDetails />} />
                <Route path='/cart' element={<Cart />} />
                <Route path='/order-placed' element={<OrderPlaced/>} />
                <Route path='/order-history' element={<OrderHistory/>} />
                <Route path='/contact' element={<Contact/>} />
                <Route path='*' element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App