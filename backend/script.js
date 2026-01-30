import express from 'express'
import cors from 'cors'
import { Employee } from './company.js'
import mongoose from 'mongoose'
import workers from './employees.js'
const app = express()
const port = 3000
app.use(cors());

const connect = await mongoose.connect('mongodb://localhost:27017/')

app.get('/', async (req, res) => {
  let counts = 0;
  for (const worker of workers) {
    if(counts<10){
      if(Math.random()>0.5){
      const employee = new Employee({ name: worker.name, salary: worker.salary, language: worker.language, city: worker.city, ismanager: worker.isManager })
      counts++
      await employee.save()
      }
    }   
  }
  res.send("data is fetched successfully")
})
app.get('/empty', async(req,res)=>{
  const clear = await Employee.deleteMany({}) 
  res.send("cleared the database")
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
