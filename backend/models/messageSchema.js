import mongoose from 'mongoose';
import validator from 'validator';


const messageSchema = new mongoose.Schema({
    firstName:{
        type:String,
        require:true,
        minlength:[3,"atleast three charcter required"]
    },
    lastName:{
        type:String,
        require:true,
        minlength:[3,"atleast three charcter required"]
    },
    email:{
        type:String,
        require:true,
        validate:[validator.isEmail,"valid emial occured"]
    },
    phoneNumber:{
        type:String,
        require:true,
        minlength:[10,"10 no required"],
        maxlength:[10,"10 no required"]
    },
    message:{
        type:String,
        require:true,
        minlength:[10,"Message required atleast 10 charcter"],
    },
})

export const Message = mongoose.model("Message",messageSchema);