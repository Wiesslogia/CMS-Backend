import {v2 as cloudinary} from "cloudinary";

cloudinary.cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});
export const configureCloudinary = () => {
    console.log("Cloudinary configured with cloud name:", process.env.CLOUDINARY_CLOUD_NAME);
    console.log("Cloudinary API Key:", process.env.CLOUDINARY_API_KEY);
    console.log("Cloudinary API Secret:", process.env.CLOUDINARY_API_SECRET);

}

export default cloudinary;