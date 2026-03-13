const eventService = require("../services/eventService");

const createEvent = async (req, res) => {
  try {
    const { title, description, eventDate, location, totalSeats } = req.body;

    if (!title || !eventDate || !location || !totalSeats) {
      return res.status(400).json({
        success: false,
        message: "Title, eventDate, location, and totalSeats are required"
      });
    }

    const event = await eventService.createEvent({
      title,
      description,
      eventDate,
      location,
      totalSeats,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: event
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getAllEvents = async (req, res) => {
  try {
    const events = await eventService.getAllEvents();

    res.status(200).json({
      success: true,
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getEventById = async (req, res) => {
  try {
    const event = await eventService.getEventById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateEvent = async (req, res) => {
  try {
    const { title, description, eventDate, location, totalSeats } = req.body;

    const event = await eventService.updateEvent({
      id: req.params.id,
      title,
      description,
      eventDate,
      location,
      totalSeats
    });

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: event
    });
  } catch (error) {
    const statusCode = error.message === "Event not found" ? 404 : 400;

    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const deleted = await eventService.deleteEvent(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Event deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent
};