class ErrorHandler extends Error{  //ErrorHandler custom class hai jo property sab Error se leta hai
    constructor(message,statusCode){  //constructor jab b ek new obj banta hai toh run hota hai toh jab bhi new obj banega toh uske under message aur statuscode jo bhi rehga yeh waha se get karlega aur usko ek type ka setmessage karlega aur set status code karlega 
        super(message);
        this.statusCode = statusCode;
    }
}

export const errorMiddleware = (err,req,res,next) =>{
    err.message = err.message || "Internal server error"
    err.statusCode = err.statusCode|| 500 //agar err.statuscode exist hi na karta ho toh 500 bhejdena hai

    if(err.code === 11000){   //mongodb ka duplicate value
        const message = `Duplicate ${Object.keys(err.keyValue)} Entered`;
        err= new ErrorHandler(message,400);
    }

    if(err.name === 'JsonWebTokenError'){
        const message = 'json Web Token Error Please try again!'
        err = new ErrorHandler(message,400);
    }

    if(err.name === 'TokenExpiredError'){
        const message = 'Token Expired Error Please try again!'
        err = new ErrorHandler(message,400);
    }
    
    if(err.name === 'CastError'){   // firstname type string and if we entered number then casterr
        const message = `Invalid ${err.path}`
        err = new ErrorHandler(message,400);
    }

//err.errors khali main message select karta hai like  "Email is required"
 const errorMessage = err.errors ? Object.values(err.errors).map(error=>error.message).join(" ") : err.message;
//👉 "Agar validation error hai toh sab field ke messages ek string mein jod do, warna jo normal error ka message hai wahi return karo."
    //Object.values(err.errors) iska matlb hai  ke object ki value ko select karo aur jab map lagayege tab ek new aaray me usko convert karo 
    //toh messge validation jo extra likhe ke aara tha wo filter out hogaya
return res.status(err.statusCode).json({
        success:false,
        message:errorMessage,
    });
}

export default ErrorHandler;

//aha file directlty import export nhi huwi 
// hai app.use middleware hai uske wajah se dono connected hai na ki directly