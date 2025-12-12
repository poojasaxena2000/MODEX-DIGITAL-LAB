import React, { createContext, useContext, useState, useEffect } from 'react'
import ApiClient from '../api/ApiClient'


const AppContext = createContext()


export const useAppContext = () => {
const ctx = useContext(AppContext)
if (!ctx) throw new Error('useAppContext must be used within AppProvider')
return ctx
}


export const AppProvider = ({ children }) => {
const [shows, setShows] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


const fetchShows = async () => {
setLoading(true)
setError(null)
try {
const res = await ApiClient.getShows()
setShows(res.data || [])
} catch (err) {
setError(err?.message || 'Failed to load shows')
} finally {
setLoading(false)
}
}


useEffect(() => { fetchShows() }, [])


const addShow = async (payload) => {
await ApiClient.createShow(payload)
await fetchShows()
}


return (
<AppContext.Provider value={{ shows, loading, error, refreshShows: fetchShows, addShow }}>
{children}
</AppContext.Provider>
)
}