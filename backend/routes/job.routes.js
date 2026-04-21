import express from 'express';
import { check } from 'express-validator';
import { getJobs, createJob, getJobStats, getJobById, updateJob, updateJobStatus, deleteJob } from '../controllers/job.controller.js';
import validate from '../middleware/validate.middleware.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// Apply protection to all job routes
router.use(protect);

router.route('/')
  .get(getJobs)
  .post(
    [
      check('company', 'Company name is required').not().isEmpty(),
      check('role', 'Role is required').not().isEmpty(),
      validate,
    ],
    createJob
  );

router.get('/stats', getJobStats);

router.route('/:id')
  .get(getJobById)
  .patch(
    [
      check('company', 'Company name is required').optional().not().isEmpty(),
      check('role', 'Role is required').optional().not().isEmpty(),
      validate,
    ],
    updateJob
  )
  .delete(deleteJob);

router.patch(
  '/:id/status',
  [
    check('status', 'Status is required').not().isEmpty(),
    check('status', 'Invalid status').isIn([
      'wishlist',
      'applied',
      'screening',
      'interview_hr',
      'interview_tech',
      'offer',
      'rejected',
      'withdrawn',
    ]),
    validate,
  ],
  updateJobStatus
);

export default router;
