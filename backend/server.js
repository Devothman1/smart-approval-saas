const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// اتصال MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-approval';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// استيراد النماذج
const User = require('./src/models/User');
const Request = require('./src/models/Request');

// Routes الأساسية
app.get('/', (req, res) => {
  res.json({
    message: 'Smart Approval API is running!',
    version: '1.0.0',
    database: 'MongoDB Connected',
    endpoints: {
      auth: '/api/auth',
      requests: '/api/requests',
      users: '/api/users'
    }
  });
});

// Route لإنشاء مستخدم (اختبار)
app.post('/api/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ success: true, user });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Route لإنشاء طلب (اختبار)
app.post('/api/requests', async (req, res) => {
  try {
    const request = new Request(req.body);
    await request.save();
    res.json({ success: true, request });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Route للحصول على جميع الطلبات
app.get('/api/requests', async (req, res) => {
  try {
    const requests = await Request.find();
    res.json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Route لموافقة/رفض طلب
app.put('/api/requests/:id', async (req, res) => {
  try {
    const { status, comment } = req.body;
    const request = await Request.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ success: false, error: 'Request not found' });
    }
    
    request.status = status;
    if (comment) {
      request.comments.push({
        user: req.body.userId || 'system',
        text: comment,
        createdAt: new Date()
      });
    }
    
    await request.save();
    
    // هنا سنضيف إرسال إشعار لاحقاً
    res.json({ 
      success: true, 
      message: `Request ${status}`,
      request 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// بدأ السيرفر
app.listen(PORT, () => {
  console.log('===========================================');
  console.log('🚀 Smart Approval SaaS');
  console.log(`📍 API: http://localhost:${PORT}`);
  console.log(`📍 MongoDB: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
  console.log('✅ Backend is running successfully!');
  console.log('===========================================');
});const express = require('express');
const app = express();
const PORT = 3000;

// Middleware الأساسية
app.use(express.json());

// Route أساسي للاختبار
app.get('/', (req, res) => {
  res.json({
    message: 'Smart Approval API is running!',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      requests: '/api/requests',
      users: '/api/users'
    }
  });
});

// Route للصحة
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date() });
});

// بدأ السيرفر
app.listen(PORT, () => {
  console.log('===========================================');
  console.log('🚀 Smart Approval SaaS');
  console.log(`📍 Server: http://localhost:${PORT}`);
  console.log(`📍 Health: http://localhost:${PORT}/health`);
  console.log('✅ Backend is running successfully!');
  console.log('===========================================');
});
