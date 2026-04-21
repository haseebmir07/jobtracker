import Job from '../models/job.model.js';
import { successResponse, errorResponse } from '../utils/response.utils.js';

export const getJobs = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 10, sort = 'appliedAt', order = 'desc' } = req.query;
    
    let query = { user: req.user._id };
    
    if (status && status !== 'all') {
      query.status = status;
    }
    
    if (search) {
      query.$or = [
        { company: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
      ];
    }
    
    const pageNumber = parseInt(page, 10);
    const pageSize = parseInt(limit, 10);
    const skip = (pageNumber - 1) * pageSize;
    
    let sortObj = {};
    sortObj[sort] = order === 'asc' ? 1 : -1;
    
    const total = await Job.countDocuments(query);
    const jobs = await Job.find(query).sort(sortObj).skip(skip).limit(pageSize);
    
    const totalPages = Math.ceil(total / pageSize);
    
    return successResponse(res, 200, 'Jobs retrieved', jobs, {
      total,
      page: pageNumber,
      limit: pageSize,
      totalPages,
    });
  } catch (error) {
    next(error);
  }
};

export const createJob = async (req, res, next) => {
  try {
    const jobData = { ...req.body, user: req.user._id };
    const job = await Job.create(jobData);
    
    return successResponse(res, 201, 'Job created', job);
  } catch (error) {
    next(error);
  }
};

export const getJobStats = async (req, res, next) => {
  try {
    const stats = await Job.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    
    const total = await Job.countDocuments({ user: req.user._id });
    
    // Format stats into object
    const formattedStats = stats.reduce((acc, curr) => {
      acc[curr._id] = curr.count;
      return acc;
    }, {});
    
    return successResponse(res, 200, 'Job statistics retrieved', { counts: formattedStats, total });
  } catch (error) {
    next(error);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user._id });
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    return successResponse(res, 200, 'Job retrieved', job);
  } catch (error) {
    next(error);
  }
};

export const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    return successResponse(res, 200, 'Job updated', job);
  } catch (error) {
    next(error);
  }
};

export const updateJobStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status },
      { new: true, runValidators: true }
    );
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    return successResponse(res, 200, 'Job status updated', job);
  } catch (error) {
    next(error);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    return successResponse(res, 200, 'Job deleted');
  } catch (error) {
    next(error);
  }
};
