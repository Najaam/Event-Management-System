const Event = require("../models/Events");

const createEvent = async ({ title, description, eventDate, location, totalSeats, createdBy }) => {
  const event = await Event.create({
    title,
    description,
    eventDate,
    location,
    totalSeats,
    availableSeats: totalSeats,
    createdBy
  });

  return event;
};

const getAllEvents = async () => {
  return await Event.find()
    .populate("createdBy", "fullName email role")
    .sort({ eventDate: 1 });
};

const getEventById = async (id) => {
  return await Event.findById(id).populate("createdBy", "fullName email role");
};

const updateEvent = async ({ id, title, description, eventDate, location, totalSeats }) => {
  const oldEvent = await Event.findById(id);

  if (!oldEvent) {
    throw new Error("Event not found");
  }

  const seatsDifference = totalSeats - oldEvent.totalSeats;
  const newAvailableSeats = oldEvent.availableSeats + seatsDifference;

  if (newAvailableSeats < 0) {
    throw new Error("Total seats cannot be less than already booked seats");
  }

  oldEvent.title = title;
  oldEvent.description = description;
  oldEvent.eventDate = eventDate;
  oldEvent.location = location;
  oldEvent.totalSeats = totalSeats;
  oldEvent.availableSeats = newAvailableSeats;

  await oldEvent.save();

  return oldEvent;
};

const deleteEvent = async (id) => {
  const deleted = await Event.findByIdAndDelete(id);
  return !!deleted;
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent
};