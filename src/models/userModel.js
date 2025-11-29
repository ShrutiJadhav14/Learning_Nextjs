import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
 name: {
     type: String,
     required: [true,"Please provide name"],
     unique: true,
    },
 email: {
    type: String,
    required: [true, "Please provide email"],
    unique: true,
},
    password: {
        type: String,
        required: [true, "Please provide password"],
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    isAdmin:{
        type: Boolean,
        default: false,
    },
    forgotPasswordToken: String,
    forgotPasswordExpiry: Date,
    verifyToken: String,
    verifyTokenExpiry: Date,

})

const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;

