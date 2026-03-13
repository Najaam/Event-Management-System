const venueService = require("../services/venueService");

const createVenue = async (req, res) => {
  try {
    const {
      name,
      description,
      location,
      capacity,
      pricePerHour,
      amenities,
      images
    } = req.body;

    if (!name || !location || !capacity || !pricePerHour) {
      return res.status(400).json({
        success: false,
        message: "Name, location, capacity, and pricePerHour are required"
      });
    }

    const venue = await venueService.createVenue({
      name,
      description,
      location,
      capacity,
      pricePerHour,
      amenities,
      images,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Venue created successfully",
      data: venue
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getAllVenues = async (req, res) => {
  try {
    const venues = await venueService.getAllVenues();

    res.status(200).json({
      success: true,
      data: venues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getVenueById = async (req, res) => {
  try {
    const venue = await venueService.getVenueById(req.params.id);

    if (!venue) {
      return res.status(404).json({
        success: false,
        message: "Venue not found"
      });
    }

    res.status(200).json({
      success: true,
      data: venue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateVenue = async (req, res) => {
  try {
    const venue = await venueService.updateVenue({
      id: req.params.id,
      ...req.body
    });

    res.status(200).json({
      success: true,
      message: "Venue updated successfully",
      data: venue
    });
  } catch (error) {
    const statusCode = error.message === "Venue not found" ? 404 : 400;

    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

const deleteVenue = async (req, res) => {
  try {
    const deleted = await venueService.deleteVenue(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Venue not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Venue deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createVenue,
  getAllVenues,
  getVenueById,
  updateVenue,
  deleteVenue
};