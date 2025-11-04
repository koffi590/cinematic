import { connectDb } from "../../lib/dbConnect"; // Connection function
import User from "../../lib/models/User"; // User Model
export default async function registrationHandler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).end();
    }
    await connectDb();
    const { username, email, password, role} = req.body;
    try {
        // check if user already exist
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return reportError.status(405).json({ message: 'User already exists' });
        } else {
            // create new user
            const newUser = User.create({ username, email, password, role })
            return res.status(200).json({ message: 'User created', userId: newUser._id });
        }
    } catch (error) {
        return reportError.status(405).json({ message: error })
    }
    
}