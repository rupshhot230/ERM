import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'erm_super_secret_jwt_key_2026_safe', {
    expiresIn: '30d'
  });
};

export const loginUser = async (req, res) => {
  try {
    const rawIdentifier = req.body.identifier || req.body.email || req.body.employeeId || '';
    const identifier = rawIdentifier.trim();
    const { password } = req.body;
    
    if (!identifier || !password) {
      return res.status(400).json({ success: false, message: 'Please provide Email/Employee ID and password' });
    }

    // Allow login by email or employeeId (case-insensitive)
    const user = await User.findOne({
      $or: [
        { email: identifier.toLowerCase() },
        { employeeId: { $regex: new RegExp(`^${identifier}$`, 'i') } }
      ]
    });

    if (user && (await user.matchPassword(password))) {
      return res.json({
        success: true,
        message: 'Login successful',
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          employeeId: user.employeeId || null,
          role: user.role,
          avatar: user.avatar,
          token: generateToken(user._id)
        }
      });
    } else {
      return res.status(401).json({ success: false, message: 'Invalid Email/Employee ID or password' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
