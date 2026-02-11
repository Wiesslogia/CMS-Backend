import Artifact from "../models/artifact.js";
import cloudinary from "../config/cloudinary.js";
// Create a new artifact
export const createArtifactService = async ({
    title,
    content,
    userId,
    filePath
}) => {
    if(!title || !content) {
        throw new Error('Title and Content are required');
    }

    const artifact = await Artifact.create({
        title,
        content,
        author: userId,
        media: filePath
    });
    let mediaURL = null;
    if (filePath) {
        const result = await cloudinary.uploader.upload(filePath, {
            folder: "artifacts"
        });
        mediaURL = result.secure_url;
        FileSystem.unlinkSync(filePath); // Remove the file from the server after uploading
    }
    console.log ("Artifact created with media URL:", mediaURL);

    const artifactData = await Artifact.create({
        title,
        content,
        author: userId,
        media: mediaURL
    });
    return artifactData;    
};

export const getArtifactsService = async ({ userId, role }) => {
  if (role === "ADMIN") { 
    return await Artifact.find().populate("author", "name email role");
  }

  return await Artifact.find({ author: userId });
};