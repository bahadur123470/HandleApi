import React, { useState, useEffect} from 'react'
import axios from 'axios'
import './App.css'

function App() {

  const [products, setProducts] = useState([])
    const [error, setError] = useState(false)
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState('')

    useEffect(() => {
      const controller = new AbortController()
    ;(
        async () => {
            try {
                setLoading(true)
                setError(false)
                const response = await axios.get('/api/products?search=' + search, { signal: controller.signal})
                setProducts(response.data)
                setLoading(false)
                console.log(response.data)
            } catch (error) {
              if (axios.isCancel(error)){
                console.log('Request was cancelled')
                return
              }
                setError(true)
                setLoading(false)
            }
        }
    )()

    return () => {
      controller.abort()
    }

    }, [search])


  return (
    <>
    <h1>Web-Store</h1>
    <input type='text' value={search} onChange={(e) => setSearch(e.target.value)} placeholder='Search for products'/>
    {loading ? <h1>loading</h1> : error ? <h1>Something went wrong</h1> : null}
    <p>Number of items available : {products.length}</p>
    </>
  )
}
      

export default App
