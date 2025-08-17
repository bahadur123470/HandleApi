// import React, { useState, useEffect } from 'react';
// import axios from 'axios'

// const CustomQuery = (urlPath) => {

//     const [products, setProducts] = useState([])
//     const [error, setError] = useState(false)
//     const [loading, setLoading] = useState(false)

//     useEffect(() => {
//     (
//         async () => {
//             try {
//                 setLoading(true)
//                 setError(false)
//                 const response = await axios.get(urlPath)
//                 setProducts(response.data)
//                 setLoading(false)
//                 console.log(response.data)
//             } catch (error) {
//                 setError(true)
//                 setLoading(false)
//             }
//         }
//     )()
//     }, [urlPath])

//     return { products, error, loading }
// }

// export default CustomQuery
