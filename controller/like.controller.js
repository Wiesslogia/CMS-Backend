import { toggleLikeService } from "../services/like.service.js";
export const toggleLike = async (req, res) => {
    try {
        const result = await toggleLikeService({
            userId: req.user.id,
            artifactId: req.params.artifactId
        });
        res.status(200).json({
            success: true,
            message: result.message ? "Liked" : "Unliked"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};