
 import {z} from 'zod';
 import { generateToken } from '../utils/generateToken.js';
 import bcrypt from 'bcryptjs';
 import { pool } from '../db.js';

//   REGISTER FUNCTION 
const register = async (req,res,next)=> {
  const schema = z.object({
    name: z.string().min(3,'Name length must be atleast 3'),
    email: z.string().email('Please enter a valid email'),
    password: z.string().min(6,'Password length must be atleast 6')
  });
  const validateSchema = schema.safeParse(req.body);
  if (!validateSchema.success) {
    return res.status (400).json ({
        success: false,
        message: validateSchema.error.issues?.[0]?.message || 'Validation Error'
    })
  };
   try {
    const {name,email,password} = validateSchema.data;
    //   CHECK EMAIL
    const checkEmail = await pool.query (`SELECT *  FROM mastery.user_table_2 WHERE email = $1`,[email]);
     const user = checkEmail.rows[0];
     if (user){
        return res.status (400).json({
            success: false,
            message: 'Email already exist: Please enter a valid email.'
        });
     }
         //    HASHING PASSWORD
      const saltRound = 10;
     const hashPassword = await bcrypt.hash(password,saltRound);
    
    //  INSERT INTO TABLE
     const newUser = await pool.query (`INSERT INTO mastery.user_table_2
        (fullname,email,password,role)
        VALUES($1,$2,$3,$4)
        RETURNING  id,fullname,email`,[name,email,hashPassword,'user']);
    //    SENDING RESPONSE
      return res.status (200).json ({
        success: true,
        message: 'Register successfully...',
        user: newUser.email
      });
   }catch (error) {
    next(error)
   }
};

  
//   LOGIN FUNCTION 
  const login = async (req,res,next) => {
    const schema = z.object({
    email: z.string().email('Please enter a valid email'),
    password: z.string().min(6,'Password length must be atleast 6')
  });
  const validateSchema = schema.safeParse(req.body);
  if (!validateSchema.success) {
    return res.status (400).json ({
        success: false,
        message: validateSchema.error.issues?.[0]?.message || 'Validation Error'
    })
 }
   try {
     const {email,password} = validateSchema.data;
     const emailExist = await pool.query (`SELECT * FROM mastery.user_table_2 WHERE email = $1`,[email]);
      const user = emailExist.rows[0];
       if (!user) {
         return res.status (400).json({
            success: false,
            message: 'Invalid email: Email does not match'
         });
       };
       
    //    CHECKING IF PASSWORD MATCH
      const isMatch = await bcrypt.compare(password,user.password);
       if (!isMatch) {
        return res.status (400).json ({
            success: false,
            message: 'Invalid password'
        });
       };
    //    GENERATING TOKEN
     const accessToken = await generateToken(user);
    //   SENDING RESPONSE
     return res.status(200).json({
        success: true,
        message: 'Login successful..',
        user: user,
        token: accessToken
     })
     
   }catch (error){
    next(error)
   }
};

 export {register,login}