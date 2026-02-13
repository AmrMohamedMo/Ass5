
require( "dotenv" ).config();

// 1- req ex
const ex = require( "express" );

// --- req mongoose
const mongoose = require( "mongoose" );

// -- import  model
const Student = require( "./models/Student" );
// -- import  model
const Classroom = require( "./models/Classroom" );


// 2- call ex server
const App = ex();

// DB Connection
async function dbConnection () {
  try {
    await mongoose.connect( process.env.DB_URL );
    console.log( "Connected to MongoDB" );
  } catch ( error ) {
    console.error( "Error connecting to MongoDB:", error );
  }
}
dbConnection();

// 3- create port
const port = process.env.PORT || 4000;

// to work with postman 
App.use( ex.json() );

// create a route
App.post( "/student", async ( req, res ) => {
  try {
    const student = await Student.create( {
      name: req.body.name
    } );

    res.status( 201 ).json( student );

  } catch ( error ) {

    res.status( 400 ).json( { msg: "Server Error" } );

  }
} );


App.post( "/classroom", async ( req, res ) => {
  try {
    const { name, student } = req.body;

    const classroom = await Classroom.create( {
      name, student
    } );

    res.status( 201 ).json( classroom );

  } catch ( error ) {

    res.status( 400 ).json( { msg: "Server Error" } );

  }
} );


// GET 
App.get( '/classroom', async ( req, res ) => {
  try {

    const classroom = await Classroom.find().populate('student');

    res.status( 200 ).json( classroom );

  } catch ( error ) {

    res.status( 500 ).json( { msg: "Server Error" } );

  }
} );


// 5- listen server
App.listen( port, () => {
  console.log( `http://localhost:${ port }` );
} );

// 698ef16cb17380e040b1c8b3








