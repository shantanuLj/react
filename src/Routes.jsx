import { createBrowserRouter } from 'react-router-dom'
import Login from './componants/auth/Login'
import Home from './componants/Home/Home'

const routes = createBrowserRouter([
    { path: '/', element: <Home /> },
    { path: '/login', element: <Login /> },
    
])

export default routes