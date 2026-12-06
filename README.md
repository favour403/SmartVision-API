SMARTKVision - AI-Powered Image Analysis API
SmartVision is a secure backend API that allowes users to upload images.The system
automatically sends the uploaded image to the Groq AI vision model to generate a description,and stores the image metadata and AI results in a PostgreSQL database.
Tech Stack
*Node.js & Express.js(Es Modules);
*PostgreSQL
*Multer (File Handling)
*Groq AI (LLM Vision API)
*JWT (Authentication) & BCRYPT(Pasword Hashing)
*Zod(Validation)

       How to Install and Run
    1 Clone the Repository
    2 Run Npm install to install dependencies


     API Endpoints
     Authentication
     *POST/auth/register -Register a new user.Requires fullname,email,and password in the JSON body.
     *POST/auth/login -Login a user and recieve a JWT token.Requires email and password.

      Image Upload (Protected -Requires Bearer Token)
      *POST/upload -Upload an image(form-data key:file).The image is saved to the server,analyzed
      by Groq AI,and metadata is saved to the database.
      Author
      Favour Edafe -TechCrush Capstone Standalone-Project
