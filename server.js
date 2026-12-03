import express from 'express'
const app = express()
const port = 3000


//   .method   (req key)
app.get("/",(req, res) => {
console.log(req.method); 
})
 //   .url   (req key) 
app.get("/about",(req, res) => {
 console.log(req.url);   
})
// url parametes .params (req key)
app.get('/allstudents/:myId', (req, res) => {
  let stdID = req.params.myId
  console.log(`student id ${stdID}`);
 
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})