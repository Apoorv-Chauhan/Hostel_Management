import mongoose from "mongoose";
const Dayschema=new mongoose.Schema({
    day:{ type:String,   required:true},
    dish:{ type:String,  required:true},

},{id:true});

const foodmenu=new mongoose.Schema({
    MealTime:{ type:String, enum:["Breakfast","Lunch","Dinner"],required:true},
    Menu:[Dayschema],
});
const menuschema=mongoose.model('Menu', foodmenu);
export  default menuschema;