import ProfileService from "../service/profile.service.js";

class ProfileController {
    // Gère la mise à jour du profil (incluant l'avatar et les infos utilisateur)
    static async updateProfile(req, res) {
        try {
            const { userId } = req.params;
            const updateData = { ...req.body };

            // Si un fichier (avatar) est présent dans la requête
            if (req.file) {
                // Construction du chemin relatif de l'avatar
                const avatarPath = `${req.protocol}://${req.get("host")}:5016/uploads/avatars/${req.file.filename}`;
                updateData.avatar = avatarPath;
            }

            const profile = await ProfileService.updateProfile(userId, updateData);
            
            if (!profile) {
                return res.status(404).json({ message: "Profil non trouvé" });
            }

            res.status(200).json(profile);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    // Gère la récupération d'un profil
    static async getProfile(req, res) {
        try {
            const { userId } = req.params;
            const profile = await ProfileService.getProfile(userId);
            
            if (!profile) {
                return res.status(404).json({ message: "Profil non trouvé" });
            }

            res.status(200).json(profile);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default ProfileController;
