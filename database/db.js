import mongoose from 'mongoose'

const connectDB =async() => {
    try{
        await mongoose.connect(process.env.DATABASE_URL,{
            dbName:"chatbot",
        });
        console.log("DataBase successfully connected");
    } catch(error){
        console.log(error);
    }
}

export default connectDB;