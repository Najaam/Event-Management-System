const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const { protect, adminOnly, userOnly } = require("../middlewares/authMiddleware");

router.post("/", protect, userOnly, bookingController.createBooking);
router.get("/my", protect, userOnly, bookingController.getMyBookings);
router.patch("/:id/cancel", protect, userOnly, bookingController.cancelMyBooking);

router.get("/", protect, adminOnly, bookingController.getAllBookings);
router.patch("/:id/status", protect, adminOnly, bookingController.updateBookingStatus);

module.exports = router;