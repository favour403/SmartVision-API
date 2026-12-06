import 'dotenv/config'
//   IMPORTING PACKAGES
 import helmet from 'helmet'
 import express from 'express'
 import cors from 'cors';
 import { connectDB } from './src/db.js';
 import { router  as authRoutes} from './src/routes/authRoutes.js';
 import { router as fileRoutes} from './src/routes/fileRoutes.js';
   const app = express ();
   const PORT = process.env.PORT || 4000
//    MOUNTING SECURITY
 app.use(helmet());
 app.use(cors())
app.use(express.json())

//    STARTING SERVER FUNCTION
 async function startServer() {
    try {
        await connectDB();
      app.use('/auth',authRoutes);
      app.use('/upload',fileRoutes);

    //    LISTENING FOR REQUEST
     app.listen(PORT,() => {
       console.log (`Server listening on Port:${PORT}`)
     })
    }catch (error) {
        console.log (error.message);
        process.env(1)
    }
 };
  startServer();