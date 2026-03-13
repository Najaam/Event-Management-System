const bookingService = require("../services/bookingService");

const createBooking = async (req, res) => {
  try {
    const {
      venueId,
      eventType,
      guestCount,
      startDateTime,
      endDateTime,
      specialRequirements
    } = req.body;

    if (!venueId || !guestCount || !startDateTime || !endDateTime) {
      return res.status(400).json({
        success: false,
        message: "venueId, guestCount, startDateTime, and endDateTime are required"
      });
    }

    const booking = await bookingService.createBooking({
      userId: req.user._id,
      venueId,
      eventType,
      guestCount,
      startDateTime,
      endDateTime,
      specialRequirements
    });

    res.status(201).json({
      success: true,
      message: "Booking request submitted successfully",
      data: booking
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await bookingService.getMyBookings(req.user._id);

    res.status(200).json({
      success: true,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await bookingService.getAllBookings();

    res.status(200).json({
      success: true,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await bookingService.updateBookingStatus(req.params.id, status);

    res.status(200).json({
      success: true,
      message: `Booking ${status.toLowerCase()} successfully`,
      data: booking
    });
  } catch (error) {
    const statusCode = error.message === "Booking not found" ? 404 : 400;

    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

const cancelMyBooking = async (req, res) => {
  try {
    const booking = await bookingService.cancelMyBooking(req.params.id, req.user._id);

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking
    });
  } catch (error) {
    const statusCode = error.message === "Booking not found" ? 404 : 400;

    res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  cancelMyBooking
};