import jwt from 'jsonwebtoken';

/**
 * Generates a JSON Web Token (JWT) for user authentication
 * @param id - The user's database ID
 * @param role - The user's role (Admin / Sales User)
 * @returns Signed JWT string
 */
export const generateToken = (id: string, role: string) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET as string, {
    expiresIn: (process.env.JWT_EXPIRE || '30d') as jwt.SignOptions['expiresIn'],
  });
};