const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, 'widgets.json');

app.use(cors());
app.use(express.json());

// Initialize data file if it doesn't exist
async function initDataFile() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify({ widgets: [] }, null, 2));
  }
}

// Read widgets
async function readWidgets() {
  const data = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(data);
}

// Write widgets
async function writeWidgets(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

// Get all widgets
app.get('/api/widgets', async (req, res) => {
  try {
    const data = await readWidgets();
    res.json(data.widgets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single widget
app.get('/api/widgets/:id', async (req, res) => {
  try {
    const data = await readWidgets();
    const widget = data.widgets.find(w => w.id === req.params.id);
    if (!widget) {
      return res.status(404).json({ error: 'Widget not found' });
    }
    res.json(widget);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create widget
app.post('/api/widgets', async (req, res) => {
  try {
    const data = await readWidgets();
    const newWidget = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...req.body
    };
    data.widgets.push(newWidget);
    await writeWidgets(data);
    res.status(201).json(newWidget);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update widget
app.put('/api/widgets/:id', async (req, res) => {
  try {
    const data = await readWidgets();
    const index = data.widgets.findIndex(w => w.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Widget not found' });
    }
    data.widgets[index] = {
      ...data.widgets[index],
      ...req.body,
      id: req.params.id,
      updatedAt: new Date().toISOString()
    };
    await writeWidgets(data);
    res.json(data.widgets[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete widget
app.delete('/api/widgets/:id', async (req, res) => {
  try {
    const data = await readWidgets();
    data.widgets = data.widgets.filter(w => w.id !== req.params.id);
    await writeWidgets(data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
initDataFile().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});

