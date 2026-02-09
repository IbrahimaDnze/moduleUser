import UserRepository from "../repository/user.repository.js";
import ProfileService from "../../profile/service/profile.service.js";
import bcrypt from "bcrypt";

class UserService {
    // Crée un utilisateur par défaut (invité) s'il n'existe pas déjà
    static async getOrCreateDefaultUser(uniqueId) {
        let user = await UserRepository.findByUniqueId(uniqueId);
        if (!user || user==null) {
            user = await UserRepository.create({
                uniqueId,
                is_default: true,
                type: "patient",
                role: "user"
            });
            // Création automatique du profil
            return await ProfileService.createDefaultProfile(user._id);
        } else {
            return { message: "L'utilisateur existe déjà" };
        }
    }

    // Inscription d'un nouvel utilisateur
    static async register(userData) {
        if (userData.password) {
            userData.password = await bcrypt.hash(userData.password, 10);
        }
        
        const user = await UserRepository.create(userData);
        // Création automatique du profil
        await ProfileService.createDefaultProfile(user._id);
        return user;
    }

    // Connexion par email ou téléphone
    static async login(identifier, password) {
        const user = await UserRepository.findByIdentifier(identifier);
        
        if (!user || !user.password) {
            throw new Error("Identifiants invalides");
        }
        
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            throw new Error("Identifiants invalides");
        }
        
        // Mise à jour de la dernière connexion
        await UserRepository.update(user._id, { 
            is_ligned_in: true, 
            last_login: new Date() 
        });
        
        return user;
    }

    // Mise à jour des informations de l'utilisateur (email, tel, mot de passe)
    static async updateUser(id, updateData) {
        // Hachage du mot de passe s'il est fourni
        if (updateData.password) {
            updateData.password = await bcrypt.hash(updateData.password, 10);
        }
        
        // Dès qu'on met à jour, ce n'est plus un compte par défaut
        updateData.is_default = false;
        if(!await UserRepository.update(id, updateData)){
            return {message:"Erreur lors de la mise à jour de l'utilisateur"};
        }
        return {message:"Mise à jour effectuée avec succès"};
    }

    //recuperer tout les utilisateur
    static async findAll() {
        return await UserRepository.findAll();
    }

    
}

export default UserService;
