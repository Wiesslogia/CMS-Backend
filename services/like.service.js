import Like from "../models/likes.js";

export const toggleLikeService = async ({ userId, artifactId }) => {
    if (!userId || !artifactId) {
        throw new Error("User ID and Artifact ID are required");
    }
    const existingLike = await Like.findOne({ user: userId, artifact: artifactId });
    if (existingLike) {
        await Like.deleteOne({ _id: existingLike._id });
        return { message: false };
    } 
    await Like.create({ user: userId, artifact: artifactId });
    return { message: true };
};