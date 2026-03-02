import { Course } from '../models/Course.js';

export async function listCourses(_req, res) {
  const courses = await Course.find().sort({ createdAt: -1 });
  res.json(courses);
}

export async function createCourse(req, res) {
  const course = await Course.create(req.body);
  res.status(201).json(course);
}

export async function updateCourse(req, res) {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!course) return res.status(404).json({ message: 'Course not found' });
  return res.json(course);
}

export async function deleteCourse(req, res) {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  return res.status(204).send();
}
