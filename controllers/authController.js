import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'


const register = async (req, res) => {
  const { name, email, password, role } = req.body
  const hashed = await bcrypt.hash(password, 10)    
    const user = new User({ name, email, password: hashed, role, status: 'active' , avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random` })
    await user.save()
    res.json({ message: 'User registered', user })
}

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });
  user.lastLogin = new Date();
  user.lastLoginIP = req.ip;
  await user.save();

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  res.json({ token, name: user.name, role: user.role });
}

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, 'name email role');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve users', error: error.message });
  }   
};

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token provided' })
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' }) 
    req.userId = decoded.id
    req.userRole = decoded.role
    next()
  })
}

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;  
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully', deletedUser });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete user', error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role } = req.body;
    const updatedUser = await User.findByIdAndUpdate(id, { name, email, role }, { new: true });
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User updated successfully', user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update user', error: error.message });
  }
};


const isAdmin = (req, res, next) => {
  if (req.userRole !== 'admin'  && req.userRole !== 'superadmin') {
    return res.status(403).json({ message: 'Access denied, contact Administrator!' })
  }   
  next()
}

export default {
  register,
  login,
  getAllUsers,
  verifyToken,
  isAdmin,
  deleteUser,
  updateUser
}
