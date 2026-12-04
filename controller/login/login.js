import pool from "../../config/db/db.js"
import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"



async function Login(req,res){
    try{
        const {email,password}=req.body;

        if(!email || !password){
            return res.status(400).json({message:"all feilds required"})
        }

        const Email = email.trim().toLowerCase();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if(!emailRegex.test(Email)){
                         return res.status(400).json({message:"invalid email"})
                }

        if(password.length<8){
            return res.status(409).json({message:"password must be 8 char long"})
        }

        const [userdata]=await pool.query("select password,id,role from users where email = ?",[Email])

        if(userdata.length===0){
            return res.status(409).json({message:"user didnt exists please register"})
        }

         const password_match = await bcryptjs.compare(password,userdata[0].password)
         if(!password_match){
            return res.status(401).json({message:"wrong password"});
         }

         const token = jwt.sign(
            {id:userdata[0].id,role:userdata[0].role},
            process.env.jwtsecret,
            {expiresIn:"1d"}
         );

         console.log("JWT generated:", !!token);
console.log("JWT secret exists:", !!process.env.jwtsecret);

             res.cookie("token", token, {
                 httpOnly: true,
                 sameSite: "none",
                 secure: true,
                  maxAge: 7 * 24 * 60 * 60 * 1000,
            });
            console.log(
    "COOKIE HEADER:",
    res.getHeader("Set-Cookie")
);

            console.log("Cookie instruction executed");

            return res.status(200).json({message:"login successfull"});

    }
    catch(err){
        console.log(err)
        return res.status(500).json({message:"internal server error"})
    }
}

export default Login