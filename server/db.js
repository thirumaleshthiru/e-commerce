import mongoose from "mongoose";

const connectToDb = async ()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/e-commerce");
        console.log("Connected to Database.")
    }
    catch(e){
        console.log(e)
    }
}

export default connectToDb;