
  //error aane pr server crush na ho iske liye
export const catchAsyncError = (theFunction)=>{
 return (req,res,next) =>{
    Promise.resolve(theFunction(req,res,next)).catch(next);  //express  ko error handle karne ke liye
 };
}
// theFunction(req,res,next) → tumhara controller run karta hai (jaise sendMessage).
// Promise.resolve(...) → ensure karta hai ki hamesha Promise return ho (chahe async ho ya normal).
// .catch(next) → agar error aayi toh Express ke error handler ko bhej dega (server crash nahi karega).
// Agar sirf theFunction() call karte toh usko req, res, next nahi milte → Express me kaam hi nahi karta.


//aha file directlty import export nhi huwi hai
// app.use middleware hai uske wajah se dono connected hai na ki directly