import mongoose from "mongoose";

const connectDB = async()=>{
    try{// cus db is always in another continent
        mongoose.connection.on('connected',()=> console.log('Database connected'))
        await mongoose.connect(`${process.env.MONGODB_URI}/cinebook`)
    }catch(error){
        console.log(error.message)
    }
}
export default connectDB