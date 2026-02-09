import {Schema,model} from "mongoose";

const userSchema = new Schema({
    email:{
        type:String,
        required:false,
        unique:false
    },
    telephone:{
        type:String,
        required:false,
        unique: true,
        sparse: true
    },
    password:{
        type:String,
        required:false
    },
    type:{
        type:String,
        required:true,
        enum:["patient","medecin"],
        default:"patient"
    },
    role:{
        type:String,
        required:true,
        enum:["admin","user"],
        default:"user"
    },
    is_ligned_in:{
        type:Boolean,
        default:false
    },
    last_login:{
        type:Date,
        default:Date.now
    },

    is_default:{
        type:Boolean,
        default:false
    },

    uniqueId: {
        type: String,
        required: false,
        unique: true,
        sparse: true
    }
    
})

//model
const UserModel = model("User", userSchema);
export default UserModel;