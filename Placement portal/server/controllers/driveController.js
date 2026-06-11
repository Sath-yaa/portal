const Drive = require('../models/Drive');

// Get all drives
const getAllDrives = async (req, res) => {
  try {
    const drives = await Drive.find().sort({ driveDate: 1 });
    res.json(drives);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get drive by ID
const getDriveById = async (req, res) => {
  try {
    const drive = await Drive.findById(req.params.id);
    if (!drive) {
      return res.status(404).json({ message: 'Drive not found' });
    }
    res.json(drive);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new drive (Admin only)
const createDrive = async (req, res) => {
  try {
    const drive = new Drive(req.body);
    await drive.save();
    res.status(201).json(drive);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update drive (Admin only)
const updateDrive = async (req, res) => {
  try {
    const drive = await Drive.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!drive) {
      return res.status(404).json({ message: 'Drive not found' });
    }
    res.json(drive);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete drive (Admin only)
const deleteDrive = async (req, res) => {
  try {
    const drive = await Drive.findByIdAndDelete(req.params.id);
    if (!drive) {
      return res.status(404).json({ message: 'Drive not found' });
    }
    res.json({ message: 'Drive deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllDrives,
  getDriveById,
  createDrive,
  updateDrive,
  deleteDrive
};
