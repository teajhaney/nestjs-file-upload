# NestJS Cloudinary File Upload API ☁️

## Overview
This project demonstarte  file upload and delete functionalities with NestJS. It seamlessly integrates Cloudinary for secure cloud storage and leverages Prisma for efficient PostgreSQL database interactions, providing a comprehensive solution for handling media assets. 🚀

## Features
- **NestJS**: Provides a powerful and structured framework for developing scalable RESTful APIs.
- **Prisma ORM**: Enables type-safe database access and streamlined data management with PostgreSQL.
- **Cloudinary**: Offers a robust, cloud-based solution for secure storage, optimization, and delivery of image and video assets.
- **Multer**: Handles `multipart/form-data` requests, making file uploads straightforward and efficient.
- **PostgreSQL**: Utilized as a reliable and scalable relational database for storing file metadata.
- **Environment Configuration**: Manages application settings securely through environment variables using `@nestjs/config`.

## Technologies Used
| Technology    | Description                                       | Link                                                      |
| :------------ | :------------------------------------------------ | :-------------------------------------------------------- |
| **NestJS**    | A progressive Node.js framework                   | [nestjs.com](https://nestjs.com/)                         |
| **TypeScript**| Superset of JavaScript that adds static typing    | [typescriptlang.org](https://www.typescriptlang.org/)     |
| **Prisma**    | Next-generation ORM for Node.js and TypeScript    | [prisma.io](https://www.prisma.io/)                       |
| **PostgreSQL**| Powerful, open-source relational database system  | [postgresql.org](https://www.postgresql.org/)             |
| **Cloudinary**| Cloud-based image and video management            | [cloudinary.com](https://cloudinary.com/)                 |
| **Multer**    | Node.js middleware for handling `multipart/form-data` | [github.com/expressjs/multer](https://github.com/expressjs/multer) |
| **ESLint**    | Pluggable and configurable linter for JS and TS   | [eslint.org](https://eslint.org/)                         |
| **Prettier**  | Opinionated code formatter                        | [prettier.io](https://prettier.io/)                       |

## Getting Started
### Installation
*(User opted out of Installation Instructions)*

### Environment Variables
To run this project, you will need to add the following environment variables to a `.env` file in the project root:

*   `PORT`: The port on which the application will listen.
    *   _Example_: `PORT=3000`
*   `DATABASE_URL`: The connection string for your PostgreSQL database.
    *   _Example_: `DATABASE_URL="postgresql://user:password@host:port/database?schema=public"`
*   `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name.
    *   _Example_: `CLOUDINARY_CLOUD_NAME="your_cloud_name"`
*   `CLOUDINARY_API_KEY`: Your Cloudinary API key.
    *   _Example_: `CLOUDINARY_API_KEY="your_api_key"`
*   `CLOUDINARY_API_SECRET`: Your Cloudinary API secret.
    *   _Example_: `CLOUDINARY_API_SECRET="your_api_secret"`

## API Documentation
### Base URL
`http://localhost:3000` (or your configured `PORT`)

### Endpoints
#### GET /
**Request**:
No payload required.

**Response**:
`"Hello World!"`

**Errors**:
- `500 Internal Server Error`: An unexpected server error occurred.

#### POST /file-upload
**Request**:
Payload must be `multipart/form-data` with a field named `file`.

_Example Payload (cURL)_:
```bash
curl -X POST \
  http://localhost:3000/file-upload \
  -H 'Content-Type: multipart/form-data' \
  -F 'file=@/path/to/your/image.jpg'
```

**Response**:
_Status_: `201 Created`
```json
{
  "id": "clouid1234567890abcdefghijkl",
  "filename": "example.jpg",
  "publicId": "example_public_id",
  "url": "https://res.cloudinary.com/your_cloud_name/image/upload/v123456789/example_public_id.jpg",
  "createdAt": "2023-10-27T10:00:00.000Z",
  "updatedAt": "2023-10-27T10:00:00.000Z"
}
```

**Errors**:
- `500 Internal Server Error`: File upload failed due to a server issue, Cloudinary problem, or database error.

#### DELETE /file-upload/:id
**Request**:
Path parameter `id`: The unique identifier of the file to be deleted.

_Example Request_:
`DELETE http://localhost:3000/file-upload/clouid1234567890abcdefghijkl`

**Response**:
_Status_: `200 OK`
```json
{
  "message": "message deleted succesffuly!!"
}
```

**Errors**:
- `500 Internal Server Error`: File not found with the provided ID, or deletion failed due to a server issue, Cloudinary problem, or database error.

## Author
- **Name**: Your Name (Placeholder)
- **LinkedIn**: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)
- **Twitter**: [@YourTwitter](https://twitter.com/YourTwitter)
- **Portfolio**: [Your Portfolio](https://yourportfolio.com)

## License
No specific license file was provided for this project.

## Badges
[![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C6?style=for-the-badge&logo=Cloudinary&logoColor=white)](https://cloudinary.com/)
[![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)
[![Prettier](https://img.shields.io/badge/prettier-1A2C34?style=for-the-badge&logo=prettier&logoColor=F7BA3E)](https://prettier.io/)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)
