
import { RouterProvider } from 'react-router-dom'
import Header from './componants/layout/header'
import Footer from './componants/layout/Footer'

import router from './Routes'

import './App.css'

function App() {

  return (
    <>
      <Header />
      <RouterProvider router={router} />
      <Footer />
    </>
  )
}

export default App
