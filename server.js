require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// connect to mongodb
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log('Error:', err));

// student schema
const studentSchema = new mongoose.Schema({
  name: String,
  subject: String,
  grade: Number
});

const Student = mongoose.model('Student', studentSchema);

// get all students
app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// add a student
app.post('/students', async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json(student);
});

// update a grade
app.put('/students/:id', async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(student);
});

// delete a student
app.delete('/students/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});