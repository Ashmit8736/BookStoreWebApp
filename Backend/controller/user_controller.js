import User from '../model/user_model.js';
import bcrypt from 'bcryptjs';

export const signup = async (req, res) => {
    try {
        const {fullname, email, password} = req.body;
        const user = await User.findOne({email: email});
        if(user){
            return res.status(400).json({message: "User already exists"});
        }
        // Hash the password before saving
        const hashPassword = await bcrypt.hash(password, 10);

        const createdUser = await User.create({
            name: fullname,
            email: email,
            password: hashPassword,
        });
         await createdUser.save();
        return res.status(201).json({message: "User created successfully", user: {
            _id: createdUser._id,
            fullname: createdUser.fullname,
            email: createdUser.email
        }}); 
    } catch (error) {
        console.error("Error in signup:", error);
        return res.status(500).json({message: "Internal server error"});
    }
}

//login controller to be added later

export const login = async (req, res) => {
    // To be implemented
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email: email});
        const isMatch = await bcrypt.compare(password, user.password);
        if(!user || !isMatch){
            return res.status(400).json({message: "Invalid username or password"});
        }else{
            return res.status(200).json({message: "Login successful", user: {
                _id: user._id,
                fullname: user.fullname,
                email: user.email   
            }});
        }
    } catch (error) {
        console.error("Error in login:", error);
        return res.status(500).json({message: "Internal server error"});
        
    }
}