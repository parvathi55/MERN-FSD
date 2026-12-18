
const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  updateDraft,
  submitRequest,
  discardRequest,
  cancelRequest,
  reviewRequest
} = require("../controller/requestController");

const router = express.Router();

router.use(protect);

// User and Admin request routes
router.post("/", createRequest);

// IMPORTANT: /my must come before /:id
router.get("/my", getMyRequests);

router.get("/", getAllRequests);

router.get("/:id", getRequestById);

router.patch("/:id", updateDraft);

router.patch("/:id/submit", submitRequest);

router.delete("/:id", discardRequest);

router.patch("/:id/cancel", cancelRequest);

router.patch("/:id/status", reviewRequest);

module.exports = router;
