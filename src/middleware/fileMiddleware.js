
 import multer from "multer";
 import path from 'path';
 import fs from 'fs'
 import { fileURLToPath } from "url";
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

    // CHECK IF DIRECTORY EXIST
  const uploadDir = path.join(__dirname, '..','..','uploads');
   if (!uploadDir) {
    fs.mkdirSync(uploadDir,{recursive: true})
   };

    // CONFIGURING MULTER
 const storage = multer.diskStorage({
    destination: (req,file,cb) => {
        cb(null,uploadDir)
    },
    filename: (req,file,cb) => {
        cb(null,Date.now() + '-' + file.originalname)
    }
 });
    //  ALLOWED FILE FUNCTION
   function fileFilter (req,file,cb) {
     const allowedFile = [
        'application/pdf',
        'image/jpeg',
        'image/png'
     ];
     if (!allowedFile.includes(file.mimetype)) {
        cb(new Error ('File not allowed'))
     }else {
        cb(null,true)
     }
   };

   const upload = multer ({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
   });
   export {upload}