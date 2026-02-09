import UserModel from "../model/user.model.js";

class UserRepository {
    static async create(userData) {
        return await UserModel.create(userData);
    }

    static async findById(id) {
        return await UserModel.findById(id);
    }

    static async findByEmail(email) {
        return await UserModel.findOne({ email });
    }

    static async findByTelephone(telephone) {
        return await UserModel.findOne({ telephone });
    }
    //sansible a la casse
    static async findByUniqueId(uniqueId) {
        return await UserModel.findOne({ uniqueId });
    }

    static async findByIdentifier(identifier) {
        // Find by email OR telephone
        return await UserModel.findOne({
            $or: [
                { email: identifier },
                { telephone: identifier }
            ]
        });
    }

    static async update(id, updateData) {
        return await UserModel.findByIdAndUpdate(id, updateData, { new: true });
    }

    //recuperer tout les utilisateur
    static async findAll() {
        return await UserModel.find();
    }
}

export default UserRepository;
