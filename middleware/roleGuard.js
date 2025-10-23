export const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const userRole = req.user.role;
    const allowedRoles = Array.isArray(roles) ? roles : [roles];

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions'
      });
    }

    next();
  };
};

export const requireAdmin = (req, res, next) => {
  return requireRole('admin')(req, res, next);
};

export const requireUser = (req, res, next) => {
  return requireRole(['user', 'admin'])(req, res, next);
};

export const requireOwnerOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
  }

  const resourceUserId = req.params.userId || req.body.userId || req.query.userId;
  const isOwner = req.user._id.toString() === resourceUserId;
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    return res.status(403).json({
      success: false,
      message: 'Access denied - not owner or admin'
    });
  }

  next();
};

export const requireFitnessLevel = (levels) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const userFitnessLevel = req.user.fitnessLevel;
    const allowedLevels = Array.isArray(levels) ? levels : [levels];

    if (!allowedLevels.includes(userFitnessLevel)) {
      return res.status(403).json({
        success: false,
        message: 'Fitness level requirement not met'
      });
    }

    next();
  };
};
