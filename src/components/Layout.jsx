import React from 'react'
import { Link } from 'react-router-dom'


const Layout = ({ children }) => {
return (
<div className="min-h-screen bg-gray-50">
<nav className="bg-white shadow-sm">
<div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
<Link to="/" className="font-bold text-lg">Ticketly</Link>
<div className="space-x-3">
<Link to="/" className="text-sm">Shows</Link>
<Link to="/admin" className="text-sm">Admin</Link>
</div>
</div>
</nav>
<main className="max-w-6xl mx-auto p-4">{children}</main>
</div>
)
}


export default Layout