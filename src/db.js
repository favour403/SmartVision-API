
   import { Pool } from "pg";
    //    DATABASE CONNECTION STRINGS
    const pool = new Pool ({connectionString: process.env.DB_URL});

    //   CONNECTION FUNCTION
     async function connectDB () {
        try {
           const result = await pool.query (`SELECT NOW()`);
           const connect = result.rows[0];
           console.log (`Database connected successfully..`,connect)
        }catch (error) {
            console.log ('Failed to connect to database',error.message);
            process.exit(1)
        }
     };
     export {connectDB,pool}