 
  import jwt from 'jsonwebtoken';
  import { pool } from '../db.js';

//    AUTH MIDDLEWARE FUNCTION
  async function protect (req,res,next) {
    let token;
   if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1]
   }
    if (!token) {
        return res.status (401).json ({
            success: false,
            message: 'Unauthroized: Invalid token'
        })
    };
    try { 
        //    CHECKING IF USER EXIST IN DB
         const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const result = await pool.query (`SELECT * FROM mastery.user_table_2 WHERE id = $1`,[decoded.id]);
        const user = result.rows[0];
         if (!user){
            return res.status (404).json({
                success: false,
                message: 'User not found.'
            })
         }
         req.user = user;
        //  CALLING NEXT TO MOVE TO THE NEXT MIDDLEWARE
        next()
    }catch (error){
        next(error)
    }
  };
  export {protect};
