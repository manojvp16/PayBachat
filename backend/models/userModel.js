import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const UserSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,  // optional, ensures firstname must exist
    minlength:2,
    maxlength:15,
    required:true,
    trim:true,
   validator:{
    validator: function(value){
      return validator.isAlpha(value,"en-US",{ignore: " "})
    },
    message:"Firstname should contain only alphabates"
   }
  },


  username: {
  type: String,
  required: [true, "Username is required"],
  unique: true,
  trim: true,
  minlength: [3, "Username must be at least 3 characters long"],
  maxlength: [20, "Username cannot exceed 20 characters"],
  match: [/^[a-zA-Z][a-zA-Z0-9._]+$/, 
          "Username must start with a letter and can only contain letters, numbers, underscores, and dots"],
 },
  


  lastname: {
    type: String,
    required: true,  // optional, ensures firstname must exist
    minlength:2,
    maxlength:15,
    required:true,
    trim:true,
   validator:{
    validator: function(value){
      return validator.isAlpha(value,"en-US",{ignore: " "})
    },
    message:"Firstname should contain only alphabates"
   }
  },



  email:{
    type:String,
    required:[true,"Email is Required"],
    unique:true,
    lowercase:true,
    trim:true,
    minlength:2,
    maxlength:25,
    validate:{
      validator: function(value){
        return validator.isEmail(value)
      }
    }
  },
  


  phone: {
  type: String,
  required: [true, "Phone number is required"],
  unique: true,
  trim: true,
  validate: {
    validator: function (value) {
      return validator.isMobilePhone(value, "any"); 
      // or "en-IN" for India, "en-US" for USA, etc.
    },
    message: "Please enter a valid phone number",
  },
  },

  
address: {
  type: String,
 
  trim: true,
  minlength: [10, "Address must be at least 10 characters long"],
  maxlength: [100, "Address cannot exceed 100 characters"],
  validate: {
    validator: function (value) {
      // Allow letters, numbers, spaces, commas, dots, dashes, and #
      return /^[a-zA-Z0-9\s,.-/#]+$/.test(value);
    },
    message: "Address contains invalid characters",
  },
},


password: {
  type: String,
  required: [true, "Password is required"],
  minlength: [8, "Password must be at least 8 characters long"],
  validate: {
    validator: function (value) {
      return validator.isStrongPassword(value, {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
      });
    },
    message:
      "Password must be at least 8 characters long and include at least 1 lowercase letter, 1 uppercase letter, 1 number, and 1 symbol",
  },
},

createdAt:{
  type:Date,
  default:Date.now
}
  
},
{ timestamps: true}
);


UserSchema.methods.getJWT= async function() {

  const user= this

  const token= await jwt.sign({_id: user._id.toString()},"PayBachat@123",{expiresIn:"7d"})

  return token
  
}

UserSchema.methods.validatePassword= async function (passwordInputbyuser){

  const user= this
  const passwordHash= user.password

  const ispasswordValid= await bcrypt.compare(passwordInputbyuser,passwordHash)
  return ispasswordValid
  
}

const User = mongoose.model("User", UserSchema);
export default User;
