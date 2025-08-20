const mongoose=require("mongoose")


const registrationSchema = new mongoose.Schema(
{
student:{ type: mongoose.Schema.Types.ObjectId, 
            ref: 'Student', 
            required: true },
event: {type: mongoose.Schema.Types.ObjectId, 
            ref: 'Event', 
            required: true },
registeredAt:{type: Date, 
            default: Date.now }
},
{ timestamps: true }
);


registrationSchema.index({ student: 1, event: 1 }, { unique: true });


const Registration = mongoose.model("registration", registrationSchema);

module.exports = Registration;