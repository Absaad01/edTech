import { Router } from 'express';
import { createCourse, deleteCourse, listCourses, updateCourse } from '../controllers/course-controller.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.get('/', listCourses);
router.post('/', protect, authorize('admin'), createCourse);
router.patch('/:id', protect, authorize('admin'), updateCourse);
router.delete('/:id', protect, authorize('admin'), deleteCourse);

export default router;
