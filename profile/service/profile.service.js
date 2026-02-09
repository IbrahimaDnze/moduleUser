import ProfileRepository from "../repository/profile.repository.js";

class ProfileService {
    // Crée un profil par défaut lié à un utilisateur
    static async createDefaultProfile(userId) {
        return await ProfileRepository.create({
            userId,
            firstName: "non defini",
            lastName: "non defini",
            is_default: true
        });
    }

    // Récupère le profil d'un utilisateur
    static async getProfile(userId) {
        return await ProfileRepository.findByUserId(userId);
    }

    // Met à jour le profil et synchronise les champs utilisateur si nécessaire
    static async updateProfile(userId, updateData) {
        // Extraction des champs appartenant au modèle User
        const userFields = {};
        if (updateData.email) userFields.email = updateData.email;
        if (updateData.telephone) userFields.telephone = updateData.telephone;
        if (updateData.password) userFields.password = updateData.password;


        // Si des champs utilisateur sont présents, on les met à jour via UserService
        if (Object.keys(userFields).length > 0) {
            // Import dynamique pour éviter les dépendances circulaires
            const { default: UserService } = await import("../../user/service/user.service.js");
            if(!await UserService.updateUser(userId, userFields)){
                throw new Error("Erreur lors de la mise à jour de l'utilisateur");
            }
            
            // On supprime ces champs pour ne pas polluer la mise à jour du Profil
            delete updateData.email;
            delete updateData.telephone;
            delete updateData.password;
        }

        // Lors d'une mise à jour, le profil n'est plus considéré comme 'par défaut'
        updateData.is_default = false;
        
        return await ProfileRepository.updateByUserId(userId, updateData);
    }
}

export default ProfileService;
