
  import express from 'express';
  import { upload } from '../middleware/fileMiddleware.js';
  import { protect } from '../middleware/authMiddleware.js';
  import { uploadFile } from '../controllers/fileController.js';
 //    SETTING UP ROUTER
  const router = express.Router();

  router.post ('/',protect,upload.single('file'),uploadFile);

  export {router};
 