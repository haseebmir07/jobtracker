import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    salary: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: [
        'wishlist',
        'applied',
        'screening',
        'interview_hr',
        'interview_tech',
        'offer',
        'rejected',
        'withdrawn',
      ],
      default: 'wishlist',
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
    jobUrl: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      maxlength: 2000,
    },
    resumeUrl: {
      type: String,
      trim: true,
    },
    followUpDate: {
      type: Date,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

const Job = mongoose.model('Job', jobSchema);
export default Job;
