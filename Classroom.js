// require mongoose
const mongoose = require( "mongoose" );

// create schema
const classroomSchema = new mongoose.Schema( {
  name: String,
  student: [ {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student'
  } ]
}, { timestamps: true } );


const Classroom = mongoose.model( "Classroom", classroomSchema );

// export
module.exports = Classroom;



