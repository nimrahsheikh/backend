// import express from 'express'
// const app = express()
// const port = 3000


//    CRUD methods create ,read , update , delete ()

//   //  REQ KEYS 
// //   .method   (req key)
// app.get("/",(req, res) => {
// console.log(req.method); 
// })
//  //   .url   (req key) 
// app.get("/about",(req, res) => {
//  console.log(req.url);   
// })
// // url parametes .params (req key)
// app.get('/allstudents/:myId', (req, res) => {
//   let stdID = req.params.myId
//   console.log(`student id ${stdID}`);

// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

//  let obj = {
//    name :"aliza",
//    age :24,
//    year : 2002
//  }

let studendata = [

  {
    name: "laiba",
    age: 23,
    year: 2003,
    id: 1
  },
  {
    name: "nimra",
    age: 21,
    year: 2005,
    id: 2

  },
  {
    name: "fatima",
    age: 22,
    year: 2004,
    id: 3
  }


]










// practice 

import express from 'express';
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send("hello")
})
app.get('/about', (req, res) => {
  console.log(req.method);

})
app.get('/studentsdata/:id', (req, res) => {
  let studentid = req.params.id
  console.log(`this is student id data ${studentid}`);

})
// responce key 
app.get('/data/:name', (req, res) => {
  let data = req.params.name
  res.send(`My name is ${data}`);

})
app.get('/data', (req, res) => {

  let data = req.params.data
  res.json(obj)
})

// app.get('/student/:id', (req, res) => {

//   let data1 = req.params.id
//   for (let i = 0; i < studendata.length; i++) {
//     // console.log(studendata[i].id);
//     let id = studendata[i].id
//     if (id ==data1 ) {
//       res.json(studendata)
//         // res.json(studendata[i])
    

//     }
//     else {
//       res.send(" not done")

//     }
//   }
// })
  // url parameters 
app.get('/students/:name',(req,res)=>{
  let paramsName = req.params.name
  let std = studendata.find((s)=>{

    return s.name === paramsName
  })
    return res.json(std)
})
app.get('/students/:id',(req,res)=>{
  let paramsId = Number(req.params.id)
  let std = studendata.find((s)=>{

    return s.id === paramsId
  })
    return res.json(std)
})

  // create.route
app.post('/createstudentdata',(req,res)=>{

studendata.push(req.body)
res.json(studendata)

})







app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})



