import { prisma } from '../db.js';

export const getDashboardStats = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.user.id;

    // Check if user is a member
    const member = await prisma.projectMember.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    if (!member) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Get all tasks
    const allTasks = await prisma.task.findMany({
      where: { projectId },
    });

    // Calculate stats
    const totalTasks = allTasks.length;
    const completedTasks = allTasks.filter((t) => t.status === 'done').length;
    const todoTasks = allTasks.filter((t) => t.status === 'todo').length;
    const inProgressTasks = allTasks.filter((t) => t.status === 'in_progress').length;

    // Get overdue tasks (due date passed and status is not done)
    const now = new Date();
    const overdueTasks = allTasks.filter(
      (t) => t.dueDate && t.dueDate < now && t.status !== 'done'
    ).length;

    // Get tasks per user
    const tasksPerUser = await prisma.task.groupBy({
      by: ['assignedTo'],
      where: {
        projectId,
      },
      _count: true,
    });

    // Get user details for task assignments
    const tasksPerUserWithDetails = await Promise.all(
      tasksPerUser.map(async (item) => {
        if (!item.assignedTo) {
          return {
            userId: null,
            userName: 'Unassigned',
            count: item._count,
          };
        }

        const user = await prisma.user.findUnique({
          where: { id: item.assignedTo },
          select: { id: true, name: true },
        });

        return {
          userId: user.id,
          userName: user.name,
          count: item._count,
        };
      })
    );

    // Get priority distribution
    const priorityDistribution = {
      high: allTasks.filter((t) => t.priority === 'high').length,
      medium: allTasks.filter((t) => t.priority === 'medium').length,
      low: allTasks.filter((t) => t.priority === 'low').length,
    };

    res.json({
      stats: {
        totalTasks,
        completedTasks,
        todoTasks,
        inProgressTasks,
        overdueTasks,
        completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
        tasksPerUser: tasksPerUserWithDetails,
        priorityDistribution,
      },
    });
  } catch (err) {
    console.error('Get dashboard stats error:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
};
