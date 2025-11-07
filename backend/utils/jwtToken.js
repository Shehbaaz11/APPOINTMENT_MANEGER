export const generateToken = (user,message,statusCode,res)=>{
   console.log("Generate token user :-",user);
    const token = user.generateJsonWebToken(); //token banaya
    const cookieName = user.role === "Admin" ? "AdminToken"  : user.role === "Patient" ? "PatientToken" : "DoctorToken"
   res.status(statusCode).cookie(cookieName,token,{ //cookie ke under token dala
    expires: new Date(
       Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 1000
    ),
    httpOnly:true,
   }).json({
    success:true,
    message,
    user,
    token,
   })

}