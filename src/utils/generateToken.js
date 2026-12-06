 import jwt from 'jsonwebtoken';

    // GENERATE TOKEN FUNCTION 
  const generateToken = async (user) => {
    return jwt.sign({id: user.id},process.env.JWT_SECRET,{expiresIn: '1d'})
  };
   export {generateToken};