# 🔧 Troubleshooting Guide - Next.js Development Server

## ✅ **Current Status: RESOLVED**

Your Next.js development server **IS RUNNING** successfully on port 3000!

**Access your website at:** http://localhost:3000

---

## 🎯 **What Was the Issue?**

The server was already running in the background, but the browser wasn't opened automatically. This is normal behavior for Next.js.

---

## 🚀 **How to Start/Stop the Server**

### **Start the Development Server:**
```bash
npm run dev
```

### **Stop the Server:**
- Press `Ctrl + C` in the terminal where it's running
- Or close the terminal window

### **Check if Server is Running:**
```bash
netstat -ano | findstr :3000
```
If you see output, the server is running.

---

## 🔍 **Common Issues & Solutions**

### **Issue 1: Port 3000 Already in Use**

**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution A - Use Different Port:**
```bash
# Run on port 3001 instead
npm run dev -- -p 3001
```

**Solution B - Kill Process on Port 3000:**
```bash
# Find the process ID
netstat -ano | findstr :3000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

---

### **Issue 2: Module Not Found Errors**

**Error Message:**
```
Module not found: Can't resolve 'swiper'
```

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
rm package-lock.json
npm install
```

---

### **Issue 3: Browser Not Opening**

**Solution:**
Manually open your browser and navigate to:
```
http://localhost:3000
```

Or run:
```bash
start http://localhost:3000
```

---

### **Issue 4: Page Shows 404 Error**

**Possible Causes:**
- Wrong URL
- Server not fully started yet

**Solution:**
1. Wait 10-20 seconds for the server to compile
2. Refresh the page (F5)
3. Check the terminal for compilation errors
4. Ensure you're at `http://localhost:3000` (not a subdirectory)

---

### **Issue 5: Changes Not Reflecting**

**Solution:**
1. **Hard Refresh:** `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
2. **Clear Cache:** Open DevTools (F12) → Network tab → Check "Disable cache"
3. **Restart Server:** `Ctrl + C` then `npm run dev`
4. **Delete .next folder:**
```bash
rm -rf .next
npm run dev
```

---

### **Issue 6: Dark Mode Not Working**

**Solution:**
1. Clear browser localStorage
2. Open DevTools (F12) → Console → Run:
```javascript
localStorage.clear()
location.reload()
```

---

### **Issue 7: Swiper/Slider Not Showing**

**Possible Cause:** CSS not loaded

**Solution:**
Check that Swiper CSS is imported in `components/TestimonialsSlider.js`:
```javascript
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
```

---

### **Issue 8: Build Errors**

**Error Message:**
```
Error: Build failed
```

**Solution:**
```bash
# Clean build
rm -rf .next
npm run build

# If that fails, reinstall dependencies
rm -rf node_modules
npm install
npm run build
```

---

### **Issue 9: Animations Not Working**

**Possible Causes:**
- Framer Motion not installed
- AOS not initialized

**Solution:**
```bash
# Verify dependencies
npm list framer-motion aos

# Reinstall if missing
npm install framer-motion aos
```

---

### **Issue 10: Forms Not Validating**

**Possible Cause:** React Hook Form not installed

**Solution:**
```bash
npm install react-hook-form
```

---

## 🛠️ **Useful Commands**

### **Check Node/NPM Version:**
```bash
node --version
npm --version
```
Required: Node 18.17 or later

### **Check Running Processes:**
```bash
# Windows
Get-Process node

# Find what's using port 3000
netstat -ano | findstr :3000
```

### **Clear Everything and Start Fresh:**
```bash
# Stop all node processes
taskkill /F /IM node.exe

# Clean project
rm -rf node_modules
rm -rf .next
rm package-lock.json

# Reinstall and run
npm install
npm run dev
```

---

## 📋 **Pre-Flight Checklist**

Before running `npm run dev`, ensure:

- [ ] Node.js 18.17+ is installed
- [ ] You're in the correct directory (`nextjs-tabs`)
- [ ] `package.json` exists
- [ ] `node_modules` folder exists (run `npm install` if not)
- [ ] Port 3000 is available
- [ ] No other Next.js projects running

---

## 🌐 **Browser Compatibility**

Tested and working on:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Edge (latest)
- ✅ Safari (latest)

---

## 🔥 **Emergency Reset**

If nothing works, do a complete reset:

```bash
# 1. Stop all Node processes
taskkill /F /IM node.exe

# 2. Navigate to project
cd c:\Users\Rachiid\CascadeProjects\personal-website-2\nextjs-tabs

# 3. Delete everything except source files
rm -rf node_modules
rm -rf .next
rm package-lock.json

# 4. Reinstall
npm install

# 5. Start fresh
npm run dev

# 6. Open browser
start http://localhost:3000
```

---

## 📞 **Still Having Issues?**

### **Check Terminal Output**
Look for specific error messages in the terminal where you ran `npm run dev`

### **Check Browser Console**
1. Open DevTools (F12)
2. Go to Console tab
3. Look for red error messages

### **Common Error Messages:**

**"Cannot find module"**
→ Run `npm install`

**"Port already in use"**
→ Kill process or use different port

**"Unexpected token"**
→ Syntax error in code, check the file mentioned

**"Module parse failed"**
→ Missing loader or wrong file type

---

## ✅ **Verification Steps**

To confirm everything is working:

1. **Server Running:**
   - Terminal shows "Ready in X.Xs"
   - No error messages

2. **Browser Opens:**
   - Navigate to http://localhost:3000
   - Page loads without errors

3. **Features Work:**
   - Hero section visible
   - Dark mode toggle works
   - Tabs switch smoothly
   - Forms validate
   - Slider auto-plays

---

## 🎉 **Success Indicators**

You'll know it's working when you see:

```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- Environments: .env

✓ Ready in 2.5s
```

And in your browser:
- Beautiful hero section with "Discover Your Next Dream Destination"
- Sticky navbar with Hatem Travel logo
- Dark mode toggle (🌙) in top-right
- Smooth animations and transitions

---

## 📚 **Additional Resources**

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Troubleshooting](https://nextjs.org/docs/messages)
- [GitHub Issues](https://github.com/vercel/next.js/issues)

---

**Your server is currently running at: http://localhost:3000** 🚀

**All 14 features are ready to explore!** ✨
