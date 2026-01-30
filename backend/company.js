import mongoose from "mongoose"
const employeeschema = new mongoose.Schema({
    name:String,
    salary:Number,
    language:String,
    city:String,
    ismanager:Boolean,
})
export const Employee = new mongoose.model('Employee',employeeschema)