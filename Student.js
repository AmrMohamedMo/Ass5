// require mongoose
const mongoose = require( "mongoose" );

// create schema
const studentSchema = new mongoose.Schema( {
  name: String,
}, { timestamps: true } );


const Student = mongoose.model( "Student", studentSchema );

// export
module.exports = Student;




