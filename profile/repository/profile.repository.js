import ProfileModel from "../model/profile.model.js";

class ProfileRepository {
    static async create(profileData) {
        return await ProfileModel.create(profileData);
    }

    static async findByUserId(userId) {
        return await ProfileModel.findOne({ userId });
    }

    static async updateByUserId(userId, updateData) {
        return await ProfileModel.findOneAndUpdate({ userId }, updateData, { new: true });
    }
}

export default ProfileRepository;
