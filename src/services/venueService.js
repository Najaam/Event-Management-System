const Venue = require("../models/Venue");

const createVenue = async ({
  name,
  description,
  location,
  capacity,
  pricePerHour,
  amenities,
  images,
  createdBy
}) => {
  const venue = await Venue.create({
    name,
    description,
    location,
    capacity,
    pricePerHour,
    amenities: amenities || [],
    images: images || [],
    createdBy
  });

  return venue;
};

const getAllVenues = async () => {
  return await Venue.find({ isActive: true })
    .populate("createdBy", "fullName email role")
    .sort({ createdAt: -1 });
};

const getVenueById = async (id) => {
  return await Venue.findById(id).populate("createdBy", "fullName email role");
};

const updateVenue = async ({
  id,
  name,
  description,
  location,
  capacity,
  pricePerHour,
  amenities,
  images,
  isActive
}) => {
  const venue = await Venue.findById(id);

  if (!venue) {
    throw new Error("Venue not found");
  }

  venue.name = name ?? venue.name;
  venue.description = description ?? venue.description;
  venue.location = location ?? venue.location;
  venue.capacity = capacity ?? venue.capacity;
  venue.pricePerHour = pricePerHour ?? venue.pricePerHour;
  venue.amenities = amenities ?? venue.amenities;
  venue.images = images ?? venue.images;
  venue.isActive = typeof isActive === "boolean" ? isActive : venue.isActive;

  await venue.save();
  return venue;
};

const deleteVenue = async (id) => {
  const deleted = await Venue.findByIdAndDelete(id);
  return !!deleted;
};

module.exports = {
  createVenue,
  getAllVenues,
  getVenueById,
  updateVenue,
  deleteVenue
};