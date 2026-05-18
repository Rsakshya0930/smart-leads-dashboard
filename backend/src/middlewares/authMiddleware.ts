import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Extend the standard Express Request to include our decoded user payload
export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

/**
 * Middleware to protect routes by verifying the JWT token.
 */
export const protect = (req: AuthRequest, res: Response, next: NextFunction): void => {
  let token;

  // Check if authorization header exists and starts with 'Bearer'
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract the token from the header
      token = req.headers.authorization.split(' ')[1];

      // Verify the token using the secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
        id: string;
        role: string;
      };

      // Attach the decoded user payload to the request object
      req.user = decoded;

      next();
    } catch (error) {
      res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  // If no token was found at all
  if (!token) {
    res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
  }
};

/**
 * Middleware to handle Role-Based Access Control (RBAC).
 * @param roles - Array of allowed roles (e.g., ['Admin'])
 */
export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    // Check if user exists on request and if their role is in the allowed list
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ 
        success: false, 
        message: `User role '${req.user?.role}' is not authorized to access this route` 
      });
      return;
    }
    next();
  };
};