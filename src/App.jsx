import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import ShowsList from './pages/ShowsList'
import Admin from './pages/Admin'
import BookingPage from './pages/BookingPage'


const App = () => {
return (
<AppProvider>
<Layout>
<Routes>
<Route path="/" element={<ShowsList/>} />
<Route path="/admin" element={<Admin/>} />
<Route path="/booking/:id" element={<BookingPage/>} />
</Routes>
</Layout>
</AppProvider>
)
}


export default App