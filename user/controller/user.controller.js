import UserService from "../service/user.service.js";

class UserController {
    static async createDefault(req, res) {
        try {
            const { uniqueId } = req.body;
            if (!uniqueId) {
                return res.status(400).json({ message: "uniqueId est requis" });
            }
            const user = await UserService.getOrCreateDefaultUser(uniqueId);
            res.status(200).json(user);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async register(req, res) {
        try {
            const user = await UserService.register(req.body);
            res.status(201).json(user);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async login(req, res) {
        try {
            const { identifier, password } = req.body;
            if (!identifier || !password) {
                return res.status(400).json({ message: "Identifiant et mot de passe requis" });
            }
            const user = await UserService.login(identifier, password);
            res.status(200).json(user);
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    }

    //recuperer tout les utilisateur
    static async findAll(req, res) {
        try {
            const users = await UserService.findAll();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default UserController;
