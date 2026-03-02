import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  title: String,
  videoUrl: String,
  isPreview: { type: Boolean, default: false },
  durationMinutes: Number
});

const sectionSchema = new mongoose.Schema({
  title: String,
  lessons: [lessonSchema]
});

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    language: { type: String, enum: ['English', 'Hausa'], required: true },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
    price: { type: Number, default: 0 },
    thumbnail: String,
    instructor: String,
    sections: [sectionSchema],
    analytics: {
      totalViews: { type: Number, default: 0 },
      completionRate: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

export const Course = mongoose.model('Course', courseSchema);
