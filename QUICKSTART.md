# Quick Start Guide - Chat Widget Builder with AG-UI

Get up and running in 5 minutes!

## 🚀 Installation

```bash
# Clone or navigate to the project
cd app-builder

# Install dependencies
npm install

# Make scripts executable (Mac/Linux)
chmod +x setup-agui.sh test-agui.sh
```

## ⚡ Quick Setup

### Option 1: Widget Builder Only (Simplest)

```bash
npm run dev
```

✅ Widget builder running at: `http://localhost:3000`  
✅ Widget API running at: `http://localhost:3001`

**Use this when:** You just want to design and preview chat widgets.

---

### Option 2: Full Stack with AG-UI (Recommended)

```bash
# First time setup
./setup-agui.sh

# Start all services
npm run dev:full
```

✅ Widget builder: `http://localhost:3000`  
✅ Widget API: `http://localhost:3001`  
✅ AG-UI Backend: `http://localhost:3002`

**Use this when:** You want dynamic AI-powered components in your chat.

---

## 📖 Step-by-Step Tutorial

### Part 1: Create Your First Widget (2 minutes)

1. **Open the builder:**
   ```
   http://localhost:3000
   ```

2. **Create a new widget:**
   - Click "Create Widget" button
   - You'll see the widget builder interface

3. **Customize appearance (Theme tab):**
   - Change primary color (try `#7c3aed` for purple)
   - Adjust border radius
   - Try different dimensions presets

4. **Configure branding (Branding tab):**
   - Set title: "Support Assistant"
   - Add subtitle: "We're here to help!"
   - Upload a logo or paste a logo URL

5. **Add behavior (Behavior tab):**
   - Set welcome message
   - Enable Quick Questions
   - Add some questions like:
     - Title: "Pricing" → Question: "Tell me about your pricing"
     - Title: "Demo" → Question: "Can I get a demo?"

6. **Save your widget:**
   - Click "Save Widget" in the top right
   - Your widget is now saved!

### Part 2: Enable AG-UI (1 minute)

**Prerequisites:** Make sure AG-UI backend is running (`npm run ag-ui`)

1. **Open Features tab** in your widget

2. **Scroll to "AG-UI Integration"**

3. **Enable the toggle:**
   - ✅ Enable AG-UI Protocol

4. **Set endpoint:**
   ```
   http://localhost:3002/api/ag-ui
   ```

5. **Select component types:**
   - ✅ Form Components
   - ✅ Card Components  
   - ✅ List Components
   - ✅ Status Components
   - ✅ Buttons Components
   - ✅ Progress Components

6. **Save the widget**

### Part 3: Test AG-UI Features (2 minutes)

Now test different messages in the live preview:

#### Test 1: Booking Form
**Type:** `I want to book an appointment`  
**Expected:** Form appears with fields for name, email, date, time

#### Test 2: Product List
**Type:** `Show me your products`  
**Expected:** List of products with pricing

#### Test 3: Contact Form
**Type:** `I need to contact support`  
**Expected:** Contact form appears

#### Test 4: Options Menu
**Type:** `What are my options?`  
**Expected:** Button group with choices

#### Test 5: Status Update
**Type:** `Check status`  
**Expected:** Status component with info

---

## 🧪 Testing & Verification

### Test the AG-UI Backend

```bash
# Health check
curl http://localhost:3002/api/ag-ui/health

# Expected output:
# {"status":"healthy","protocol":"AG-UI","version":"1.0.0",...}
```

### Run Automated Tests

```bash
./test-agui.sh
```

This will test:
- Health endpoint
- Chat with booking intent
- Chat with products intent

---

## 🎨 Display Modes

Your widget can be displayed in two ways:

### Bubble Mode (Default)
- Floating button in corner
- Expands to show chat
- Great for: Most websites

**Set in:** General tab → Display Mode → Bubble

### Panel Mode
- Fixed side panel
- Always visible or collapsible
- Great for: Admin panels, dashboards

**Set in:** General tab → Display Mode → Side Panel

---

## 🔧 Common Customizations

### Change Widget Size

**Theme tab → Widget Dimensions:**
- Small: 350px × 500px
- Medium: 400px × 600px (default)
- Large: 500px × 700px
- Custom: Enter your own values

**Note:** System enforces min/max limits:
- Width: 280px - 800px
- Height: 300px - 900px

### Change Quick Questions Position

**Behavior tab → Quick Questions:**
- **Below Messages:** Shows in chat area (recommended)
- **Above Input:** Always visible above input box

### Change Quick Questions Mode

**Behavior tab → Quick Questions → Send Mode:**
- **Direct Send:** Instantly sends question to AI
- **Preview Mode:** Fills input box for user to edit first

---

## 🚢 Production Deployment

### Deploy AG-UI Backend

#### Using Railway/Heroku:
```bash
# Add your backend
git subtree push --prefix server railway main

# Set environment variable
OPENAI_API_KEY=your-key-here  # Only for ag-ui-openai.js
```

#### Using Docker:
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY server/ ./server/
EXPOSE 3002
CMD ["node", "server/ag-ui-server.js"]
```

### Deploy Widget Builder

```bash
# Build frontend
npm run build

# Deploy dist/ folder to:
# - Vercel
# - Netlify
# - Cloudflare Pages
```

### Update Widget Configuration

After deployment, edit your widgets to use production URLs:

**AG-UI Endpoint:**
```
https://your-agui-backend.com/api/ag-ui
```

---

## 📊 Feature Comparison

| Feature | Widget Builder Only | With AG-UI |
|---------|-------------------|------------|
| Visual customization | ✅ | ✅ |
| Theme & branding | ✅ | ✅ |
| Quick questions | ✅ | ✅ |
| Static responses | ✅ | ✅ |
| **Dynamic forms** | ❌ | ✅ |
| **Interactive cards** | ❌ | ✅ |
| **Button groups** | ❌ | ✅ |
| **Status updates** | ❌ | ✅ |
| **AI-generated UI** | ❌ | ✅ (with OpenAI) |

---

## 🆘 Troubleshooting

### Issue: AG-UI components not showing

**Solution:**
1. Check AG-UI is running: `curl http://localhost:3002/api/ag-ui/health`
2. Verify endpoint in widget Features tab
3. Make sure AG-UI is enabled
4. Check browser console for errors

### Issue: "Failed to get response from AG-UI"

**Solution:**
1. Ensure backend is running: `npm run ag-ui`
2. Check for CORS errors in browser console
3. Verify the endpoint URL is correct
4. Try restarting the AG-UI backend

### Issue: Create button not visible

**Solution:**
1. Refresh the page
2. Clear browser cache
3. Check browser console for errors

### Issue: Widget dimensions not applying

**Solution:**
1. Make sure you saved the widget
2. Refresh the preview
3. Check that values are within min/max limits (280-800px width, 300-900px height)

---

## 🎓 Next Steps

### Learn More

- **AG-UI Documentation:** See `server/README-AGUI.md`
- **Main README:** See `README.md`
- **Example Pages:** 
  - `public/example.html` - Bubble mode demo
  - `public/example-panel.html` - Panel mode demo

### Customize Your Backend

Edit `server/ag-ui-server.js` to:
- Add new intents
- Customize form fields
- Create custom components
- Add business logic

### Integrate AI

Switch to `ag-ui-openai.js` for real AI:
1. Get OpenAI API key from https://platform.openai.com
2. Create `server/.env` and add: `OPENAI_API_KEY=your-key`
3. Run: `npm run ag-ui:openai`
4. Update endpoint to `http://localhost:3003/api/ag-ui`

---

## 💡 Pro Tips

1. **Test locally first:** Always test with `npm run dev:full` before deploying

2. **Use preview mode for quick questions:** Let users review before sending

3. **Keep forms short:** 3-5 fields maximum for better UX

4. **Use status components:** Great for showing success/error after form submissions

5. **Customize intents:** Edit `ag-ui-server.js` to match your business needs

6. **Monitor responses:** Check server logs to see what intents are being triggered

---

## ✅ Checklist

- [ ] Installed dependencies (`npm install`)
- [ ] Started widget builder (`npm run dev`)
- [ ] Created first widget
- [ ] Customized theme and branding
- [ ] Added quick questions
- [ ] Started AG-UI backend (`npm run ag-ui`)
- [ ] Enabled AG-UI in widget Features
- [ ] Tested booking form
- [ ] Tested product list
- [ ] Tested contact form
- [ ] Saved widget successfully

**🎉 Congratulations! You're ready to build amazing chat widgets!**

---

Need help? Check:
- `README.md` - Full documentation
- `server/README-AGUI.md` - AG-UI details
- GitHub issues - Community support

