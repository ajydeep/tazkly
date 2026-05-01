import { prisma } from '../db.js';

export const createProject = async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.user.id;

    if (!name) {
      return res.status(400).json({ error: 'Project name is required' });
    }

    // Create project
    const project = await prisma.project.create({
      data: {
        name,
        createdBy: userId,
      },
    });

    // Add creator as admin member
    await prisma.projectMember.create({
      data: {
        userId,
        projectId: project.id,
        role: 'admin',
      },
    });

    res.status(201).json({
      message: 'Project created successfully',
      project,
    });
  } catch (err) {
    console.error('Create project error:', err);
    res.status(500).json({ error: 'Failed to create project' });
  }
};

export const getUserProjects = async (req, res) => {
  try {
    const userId = req.user.id;

    const projects = await prisma.project.findMany({
      where: {
        members: {
          some: {
            userId,
          },
        },
      },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        _count: {
          select: {
            tasks: true,
          },
        },
      },
    });

    res.json({
      projects,
    });
  } catch (err) {
    console.error('Get projects error:', err);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

export const addProjectMember = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { email, role } = req.body;
    const userId = req.user.id;
    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedEmail || !role) {
      return res.status(400).json({ error: 'Email and role are required' });
    }

    if (!['admin', 'member'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    // Check if requester is admin
    const requesterMember = await prisma.projectMember.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    if (!requesterMember || requesterMember.role !== 'admin') {
      return res.status(403).json({ error: 'Only admins can add members' });
    }

    let user = await prisma.user.findFirst({
      where: {
        email: {
          equals: normalizedEmail,
          mode: 'insensitive',
        },
      },
    });

    if (!user) {
      const fallbackUsers = await prisma.user.findMany({
        select: { id: true, name: true, email: true },
      });
      user = fallbackUsers.find(
        (candidate) => candidate.email.trim().toLowerCase() === normalizedEmail
      );
    }

    if (!user) {
      console.log('[addProjectMember] No user found for email:', normalizedEmail);
    }

    if (!user) {
      const invite = await prisma.projectInvite.upsert({
        where: {
          email_projectId: {
            email: normalizedEmail,
            projectId,
          },
        },
        update: {
          role,
          invitedBy: userId,
        },
        create: {
          email: normalizedEmail,
          projectId,
          role,
          invitedBy: userId,
        },
      });

      return res.status(201).json({
        message: `Invite saved. When this email signs up, they will be added to this project as ${
          role === 'admin' ? 'Admin' : 'Member'
        }.`,
        invited: true,
        invite,
      });
    }

    // Check if already a member
    const existingMember = await prisma.projectMember.findUnique({
      where: {
        userId_projectId: {
          userId: user.id,
          projectId,
        },
      },
    });

    if (existingMember) {
      return res.status(400).json({ error: 'User is already a member' });
    }

    // Add member
    const member = await prisma.projectMember.create({
      data: {
        userId: user.id,
        projectId,
        role,
      },
    });

    await prisma.projectInvite.deleteMany({
      where: {
        email: {
          equals: user.email,
          mode: 'insensitive',
        },
        projectId,
      },
    });

    res.status(201).json({
      message: 'Member added successfully',
      member: {
        ...member,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (err) {
    console.error('Add member error:', err);
    res.status(500).json({ error: 'Failed to add member' });
  }
};

export const removeProjectMember = async (req, res) => {
  try {
    const { projectId, userId } = req.params;
    const requesterId = req.user.id;

    // Check if requester is admin
    const requesterMember = await prisma.projectMember.findUnique({
      where: {
        userId_projectId: {
          userId: requesterId,
          projectId,
        },
      },
    });

    if (!requesterMember || requesterMember.role !== 'admin') {
      return res.status(403).json({ error: 'Only admins can remove members' });
    }

    // Prevent removing yourself if you're the only admin
    if (userId === requesterId) {
      const adminCount = await prisma.projectMember.count({
        where: {
          projectId,
          role: 'admin',
        },
      });

      if (adminCount === 1) {
        return res.status(400).json({ error: 'Cannot remove the only admin' });
      }
    }

    // Remove member
    await prisma.projectMember.delete({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    res.json({
      message: 'Member removed successfully',
    });
  } catch (err) {
    console.error('Remove member error:', err);
    res.status(500).json({ error: 'Failed to remove member' });
  }
};

export const searchEligibleUsers = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { q } = req.query;
    const userId = req.user.id;

    const requesterMember = await prisma.projectMember.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId,
        },
      },
    });

    if (!requesterMember || requesterMember.role !== 'admin') {
      return res.status(403).json({ error: 'Only admins can search users' });
    }

    const existingMembers = await prisma.projectMember.findMany({
      where: { projectId },
      select: { userId: true },
    });
    const memberIds = existingMembers.map((m) => m.userId);

    const term = (q || '').trim();

    const users = await prisma.user.findMany({
      where: {
        id: { notIn: memberIds.length > 0 ? memberIds : undefined },
        ...(term && {
          OR: [
            { email: { contains: term, mode: 'insensitive' } },
            { name: { contains: term, mode: 'insensitive' } },
          ],
        }),
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
      orderBy: { name: 'asc' },
      take: 10,
    });

    res.json({ users });
  } catch (err) {
    console.error('Search eligible users error:', err);
    res.status(500).json({ error: 'Failed to search users' });
  }
};

export const getProjectDetails = async (req, res) => {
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

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        invites: member.role === 'admin'
          ? {
              orderBy: {
                createdAt: 'desc',
              },
            }
          : false,
      },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ project });
  } catch (err) {
    console.error('Get project details error:', err);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
};
