import express from 'express';   
import dotenv from 'dotenv';     
import mongoose from 'mongoose'; 
import cors from 'cors';
import bookRoutes from './route/book_route.js';
import userRoutes from './route/user_route.js';


const app = express();

app.use(cors());
app.use(express.json());

dotenv.config();
const PORT = process.env.PORT || 4000;
const URI = process.env.MongoDBURI;

// Connect to MongoDB
try {
    mongoose.connect(URI);  // No need to include useNewUrlParser and useUnifiedTopology anymore
    console.log("Connected to MongoDB successfully");
} catch (error) {
    console.error("Error connecting to MongoDB:", error);
}

//define routes
app.use('/book', bookRoutes);
app.use('/user', userRoutes); 

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
