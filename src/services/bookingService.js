const Booking = require("../models/Booking");
const Venue = require("../models/Venue");

const createBooking = async ({
  userId,
  venueId,
  eventType,
  guestCount,
  startDateTime,
  endDateTime,
  specialRequirements
}) => {
  const venue = await Venue.findById(venueId);

  if (!venue || !venue.isActive) {
    throw new Error("Venue not found or inactive");
  }

  if (guestCount > venue.capacity) {
    throw new Error("Guest count exceeds venue capacity");
  }

  const start = new Date(startDateTime);
  const end = new Date(endDateTime);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new Error("Invalid booking date/time");
  }

  if (start >= end) {
    throw new Error("End date/time must be after start date/time");
  }

  const overlappingBooking = await Booking.findOne({
    venue: venueId,
    bookingStatus: { $in: ["Pending", "Approved"] },
    startDateTime: { $lt: end },
    endDateTime: { $gt: start }
  });

  if (overlappingBooking) {
    throw new Error("Venue is already booked for the selected time");
  }

  const durationMs = end - start;
  const durationHours = Math.ceil(durationMs / (1000 * 60 * 60));
  const totalAmount = durationHours * venue.pricePerHour;

  const booking = await Booking.create({
    user: userId,
    venue: venueId,
    eventType,
    guestCount,
    startDateTime: start,
    endDateTime: end,
    specialRequirements,
    totalAmount,
    bookingStatus: "Pending"
  });

  return await Booking.findById(booking._id)
    .populate("user", "fullName email role")
    .populate("venue", "name location capacity pricePerHour");
};

const getMyBookings = async (userId) => {
  return await Booking.find({ user: userId })
    .populate("venue", "name location capacity pricePerHour")
    .sort({ createdAt: -1 });
};

const getAllBookings = async () => {
  return await Booking.find()
    .populate("user", "fullName email role")
    .populate("venue", "name location capacity pricePerHour")
    .sort({ createdAt: -1 });
};

const updateBookingStatus = async (id, status) => {
  const booking = await Booking.findById(id);

  if (!booking) {
    throw new Error("Booking not found");
  }

  if (!["Approved", "Rejected"].includes(status)) {
    throw new Error("Invalid booking status");
  }

  booking.bookingStatus = status;
  await booking.save();

  return await Booking.findById(booking._id)
    .populate("user", "fullName email role")
    .populate("venue", "name location capacity pricePerHour");
};

const cancelMyBooking = async (id, userId) => {
  const booking = await Booking.findOne({ _id: id, user: userId });

  if (!booking) {
    throw new Error("Booking not found");
  }

  if (booking.bookingStatus === "Cancelled") {
    throw new Error("Booking is already cancelled");
  }

  booking.bookingStatus = "Cancelled";
  await booking.save();

  return booking;
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  cancelMyBooking
};