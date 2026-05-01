import { prisma } from '../db.js';
const MIN_DUE_YEAR = 2000;
const MAX_DUE_YEAR = 2100;

export const createTask = async (req, res) => {
  try {
    const { projectId, title, description, dueDate, priority, assignedTo } = req.body;
    const userId = req.user.id;

    if (!projectId || !title) {
      return res.status(400).json({ error: 'Project ID and title are required' });
    }

    // Check if user is admin in project
    const projectMember = await prisma.projectMember.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    if (!projectMember || projectMember.role !== 'admin') {
      return res.status(403).json({ error: 'Only admins can create tasks' });
    }

    // Validate priority
    if (priority && !['low', 'medium', 'high'].includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority' });
    }

    // If assignedTo is provided, check if user is a project member
    if (assignedTo) {
      const assignedMember = await prisma.projectMember.findUnique({
        where: {
          userId_projectId: {
            userId: assignedTo,
            projectId,
          },
        },
      });

      if (!assignedMember) {
        return res.status(400).json({ error: 'Assigned user is not a project member' });
      }
    }

    let parsedDueDate = null;
    if (dueDate) {
      parsedDueDate = new Date(dueDate);
      if (Number.isNaN(parsedDueDate.getTime())) {
        return res.status(400).json({ error: 'Invalid due date' });
      }
      const dueYear = parsedDueDate.getUTCFullYear();
      if (dueYear < MIN_DUE_YEAR || dueYear > MAX_DUE_YEAR) {
        return res
          .status(400)
          .json({ error: `Due date year must be between ${MIN_DUE_YEAR} and ${MAX_DUE_YEAR}` });
      }
    }

    const task = await prisma.task.create({
      data: {
        title,
        description: description || null,
        dueDate: parsedDueDate,
        priority: priority || 'medium',
        projectId,
        assignedTo: assignedTo || null,
        createdBy: userId,
      },
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    res.status(201).json({
      message: 'Task created successfully',
      task,
    });
  } catch (err) {
    console.error('Create task error:', err);
    res.status(500).json({ error: 'Failed to create task' });
  }
};

export const getProjectTasks = async (req, res) => {
  try {
    const { projectId } = req.query;
    const userId = req.user.id;

    if (!projectId) {
      return res.status(400).json({ error: 'Project ID is required' });
    }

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

    const tasks = await prisma.task.findMany({
      where: { projectId },
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json({ tasks });
  } catch (err) {
    console.error('Get tasks error:', err);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { title, description, dueDate, priority, status, assignedTo } = req.body;
    const userId = req.user.id;

    // Get task with project info
    const task = await prisma.task.findUnique({
      where: { id: taskId },
      include: {
        project: {
          include: {
            members: {
              where: { userId },
            },
          },
        },
      },
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const projectMember = task.project.members[0];

    if (!projectMember) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Check authorization: admin can update any task, member can only update assigned tasks
    if (projectMember.role !== 'admin' && task.assignedTo !== userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Validate inputs
    if (priority && !['low', 'medium', 'high'].includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority' });
    }

    if (status && !['todo', 'in_progress', 'done'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    // If changing assignee, check membership
    if (assignedTo) {
      const assignedMember = await prisma.projectMember.findUnique({
        where: {
          userId_projectId: {
            userId: assignedTo,
            projectId: task.projectId,
          },
        },
      });

      if (!assignedMember) {
        return res.status(400).json({ error: 'Assigned user is not a project member' });
      }
    }

    let parsedDueDate;
    if (dueDate !== undefined) {
      parsedDueDate = dueDate ? new Date(dueDate) : null;
      if (dueDate && Number.isNaN(parsedDueDate.getTime())) {
        return res.status(400).json({ error: 'Invalid due date' });
      }
      if (dueDate && parsedDueDate) {
        const dueYear = parsedDueDate.getUTCFullYear();
        if (dueYear < MIN_DUE_YEAR || dueYear > MAX_DUE_YEAR) {
          return res.status(400).json({
            error: `Due date year must be between ${MIN_DUE_YEAR} and ${MAX_DUE_YEAR}`,
          });
        }
      }
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(dueDate !== undefined && { dueDate: parsedDueDate }),
        ...(priority && { priority }),
        ...(status && { status }),
        ...(assignedTo !== undefined && { assignedTo }),
      },
      include: {
        assignedUser: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    res.json({
      message: 'Task updated successfully',
      task: updatedTask,
    });
  } catch (err) {
    console.error('Update task error:', err);
    res.status(500).json({ error: 'Failed to update task' });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const userId = req.user.id;

    // Get task with project info
    const task = await prisma.task.findUnique({
      where: { id: taskId },
      include: {
        project: {
          include: {
            members: {
              where: { userId },
            },
          },
        },
      },
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const projectMember = task.project.members[0];

    if (!projectMember) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Only admins can delete
    if (projectMember.role !== 'admin') {
      return res.status(403).json({ error: 'Only admins can delete tasks' });
    }

    await prisma.task.delete({
      where: { id: taskId },
    });

    res.json({
      message: 'Task deleted successfully',
    });
  } catch (err) {
    console.error('Delete task error:', err);
    res.status(500).json({ error: 'Failed to delete task' });
  }
};
