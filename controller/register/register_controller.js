import pool from "../../config/db/db.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
async function Register_Controller(req,res){
try{
const {name,email,password,confirmpassword,role}=req.body;
console.log(name,email,password,confirmpassword,role);
if(!name || !email || !password || !confirmpassword || !role){
    return res.status(400).json({message:"please fill all the details"})
}

const Email = email.trim().toLowerCase();
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if(!emailRegex.test(Email)){
    return res.status(400).json({message:"invalid email"})
}

if(password.length<8){
    return res.status(400).json({message:"password length is less than 8 char "})
}

if(password !== confirmpassword){
return res.status(400).json({message:"password do not match"})
}

const hashed_password = await bcrypt.hash(password,10)

const [existinguser] = await pool.query("select * from users where email = ?",[Email])

if(existinguser.length>0){
    return res.status(409).json({message:"user already exists please login"})
}

const [insertuser] = await pool.query("insert into users(name,email,password,role) values (?,?,?,?)",[name,Email,hashed_password,role])

const [userjwt] =await pool.query("select id, role from users where email = ?",[Email])

const token = jwt.sign(
    {id:userjwt[0].id, role:userjwt[0].role},
    process.env.jwtsecret,
    {expiresIn:"1d"}
);

res.cookie("token", token, {
  httpOnly: true,
  sameSite: "none",
  secure: true,
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

return res.status(200).json({message:"users account has been created"});
}
catch(err){
    console.log(err)
    return res.status(500).json({message:"internal server error"})
}
    


}
export default Register_Controller