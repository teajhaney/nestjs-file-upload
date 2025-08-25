import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { v2 as cloudinary } from 'cloudinary';
import * as fs from 'fs';
@Injectable()
export class FileUploadService {
  constructor(private prisma: PrismaService) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
  }

  //UPLOAD FILE
  async uplaodFile(file: Express.Multer.File) {
    try {
      const cloudinaryUplaod = await this.uplaodToCloudinary(file.path);

      const uplaodFile = await this.prisma.file.create({
        data: {
          filename: file.originalname,
          publicId: cloudinaryUplaod.public_id,
          url: cloudinaryUplaod.secure_url,
        },
      });

      fs.unlinkSync(file.path);

      return uplaodFile;
    } catch (error) {
      //removing file from local error  incase there is any error
      if (file.path && fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }

      throw new InternalServerErrorException(
        'File upload failed! Please try again later!',
      );
    }
  }

  //DELTE FILE
  async deleteFile(fileId: string) {
    try {
      const file = await this.prisma.file.findUnique({
        where: { id: fileId },
      });

      if (!file) {
        throw new Error('File not fouund, try with a new ID');
      }

      await cloudinary.uploader.destroy(file.publicId);

      await this.prisma.file.delete({
        where: { id: file.id },
      });

      return {
        message: 'message deleted succesffuly!!',
      };
    } catch (error) {
      throw new InternalServerErrorException(
        'File deletion failed! Please try again later!',
      );
    }
  }

  //UPLOAD TO CLOUDINARY PRIVATE METHOD
  private uplaodToCloudinary(filePath: string): Promise<any> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload(filePath, (error, result) => {
        if (error) reject(error);
        resolve(result);
      });
    });
  }
}
