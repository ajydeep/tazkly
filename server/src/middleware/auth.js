import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

export const requireRole = (requiredRole) => {
  return async (req, res, next) => {
    try {
      const { prisma } = req.app.locals;
      const { projectId } = req.params || req.body;

      if (!projectId && requiredRole !== 'global') {
        return res.status(400).json({ error: 'Project ID required' });
      }

      if (requiredRole === 'global') {
        // Global admin check (if needed in future)
        return next();
      }

      // Check project membership and role
      const projectMember = await prisma.projectMember.findUnique({
        where: {
          userId_projectId: {
            userId: req.user.id,
            projectId,
          },
        },
      });

      if (!projectMember) {
        return res.status(403).json({ error: 'Not a member of this project' });
      }

      if (requiredRole === 'admin' && projectMember.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
      }

      req.projectMember = projectMember;
      next();
    } catch (err) {
      return res.status(500).json({ error: 'Authorization check failed' });
    }
  };
};
