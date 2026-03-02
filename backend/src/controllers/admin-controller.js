import { Course } from '../models/Course.js';
import { Payment } from '../models/Payment.js';
import { User } from '../models/User.js';

export async function analyticsOverview(_req, res) {
  const [totalStudents, activeSubscriptions, freeUsers, paidUsers, monthlyRevenue, yearlyRevenue] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ subscriptionStatus: 'active' }),
    User.countDocuments({ subscriptionType: 'none' }),
    User.countDocuments({ subscriptionType: { $in: ['monthly', 'yearly'] } }),
    Payment.aggregate([{ $match: { planType: 'monthly', status: 'successful' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    Payment.aggregate([{ $match: { planType: 'yearly', status: 'successful' } }, { $group: { _id: null, total: { $sum: '$amount' } } }])
  ]);

  const courses = await Course.find({}, 'title analytics');

  res.json({
    metrics: {
      totalStudents,
      activeSubscriptions,
      freeUsers,
      paidUsers,
      monthlyRevenue: monthlyRevenue[0]?.total ?? 0,
      yearlyRevenue: yearlyRevenue[0]?.total ?? 0
    },
    courseInsights: courses
  });
}
