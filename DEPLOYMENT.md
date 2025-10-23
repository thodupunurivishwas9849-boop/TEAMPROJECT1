# Render Deployment Guide for FitLife

## MongoDB Atlas Configuration

### 1. Whitelist All IPs in MongoDB Atlas
- Go to MongoDB Atlas Dashboard
- Select your project and cluster
- Click "Network Access" in the left sidebar
- Click "Add IP Address"
- Select "Allow Access from Anywhere" (0.0.0.0/0)
- Add comment: "Render deployment"
- Click "Confirm"

### 2. Get Your MongoDB Connection String
- In MongoDB Atlas, click "Connect" on your cluster
- Choose "Connect your application"
- Copy the connection string
- Replace `<password>` with your actual database password
- Replace `<dbname>` with your database name (e.g., `fitlife`)

### 3. Render Environment Variables
Set these environment variables in your Render dashboard:

```
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fitlife?retryWrites=true&w=majority
JWT_SECRET=your-super-secure-production-secret-key-change-this
JWT_EXPIRE=7d
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,image/webp
```

### 4. Generate Secure JWT Secret
Run this command to generate a secure JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 5. Render Build Settings
- Build Command: `npm install`
- Start Command: `npm start`
- Node Version: 18.x or 20.x

### 6. Common Issues and Solutions

#### Issue: "Could not connect to any servers"
**Solution**: 
- Ensure IP whitelist includes 0.0.0.0/0
- Check MongoDB connection string format
- Verify username/password are correct

#### Issue: "Authentication failed"
**Solution**:
- Check database user permissions
- Ensure user has read/write access to the database

#### Issue: "Database not found"
**Solution**:
- Create the database in MongoDB Atlas
- Or update connection string to use existing database

### 7. Testing Connection
After deployment, check your Render logs for:
```
MongoDB Connected: your-cluster-name
```

If you see this message, your database connection is working!
