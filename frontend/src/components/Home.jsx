import { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../axiosinterceptor';

const Home = () => {
    const [products, setProducts] = useState([])
    useEffect(() => {
        axios.get("http://localhost:3500/product/")
            .then((res) => {
                setProducts(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])
    const deleteProduct = (id) => {
        axiosInstance.delete("http://localhost:3500/product/delete/" + id)
            .then((res) => {
                alert("Deleted successfully")
                window.location.reload()
            })
            .catch((err) => {
                console.log(err)
            })
    }
    let navigate = useNavigate()
    const updateProduct = (product) => {
        navigate('/addpro', { state: { product } })
    }
    let token = localStorage.getItem('token')
    return (
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {products.map((product, index) => (
                <Card key={index} sx={{ maxWidth: 300 }}>
                    <CardMedia
                        component="img"
                        height="200"
                        image={product.imageUrl}
                        title={product.productTitle}
                    />

                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {product.productTitle}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {product.productDescription}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.primary' }}>
                            {product.status}
                        </Typography>
                    </CardContent>
                    <CardActions>
                        <Button size="small">Learn More</Button>
                        {token && (
                            <>
                                <Button size="small" onClick={() => { updateProduct(product) }}>Edit</Button>
                                <Button size="small" onClick={() => { deleteProduct(product._id) }}>Delete</Button>
                            </>
                        )}
                    </CardActions>
                </Card>
            ))}
        </div>
    )
}

export default Home