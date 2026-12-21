import { createBrowserRouter } from 'react-router-dom'
import Login from './componants/auth/Login'
import Home from './componants/Home/Home'
import ProductList from './componants/product/product-list/ProductList'

const routes = createBrowserRouter([
    { path: '/', element: <Home /> },
    { path: '/login', element: <Login /> },
    { path: '/product-list', element: <ProductList /> },

])

export default routes