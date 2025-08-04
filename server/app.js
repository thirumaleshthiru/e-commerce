import express from 'express'
import connectToDb from './db.js'
import cors from 'cors'
import authRoutes from './routes/authRoutes.js'
import prodouctRoutes from './routes/productRoutes.js'
const app = express();
app.use(cors());
app.use(express.json());  

connectToDb();


app.use("/api/auth",authRoutes)
app.use("/api/products",prodouctRoutes)

app.listen(7000, ()=>{
    console.log("App is listening on PORT 7000")
})