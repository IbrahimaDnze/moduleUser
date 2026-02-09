import {Schema,model} from "mongoose";

const profileSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    firstName: {
        type: String,
        required: false
    },
    lastName: {
        type: String,
        required: false
    },
    avatar: {
        type: String,
        required: false
    },
    bio: {
        type: String,
        required: false
    },
    profession: {
        type: String,
        required: false
    },
    is_verified:{
        type:Boolean,
        default:false
    },
    is_default:{
        type:Boolean,
        default:true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});


const ProfileModel = model("Profile", profileSchema);
export default ProfileModel;
