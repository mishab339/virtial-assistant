import { v2 as cloudinary } from "cloudinary";
import fs from 'fs'
const uploadCloudinary = async (filepath) => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  try {
    const uploadResult = await cloudinary.uploader.upload(filepath)
    fs.unlinkSync(filepath)
    return uploadResult.secure_url
  } catch (error) {
    return resizeBy.status(500).json({message:"cloudinary error"})
  }
};

export default uploadCloudinary
