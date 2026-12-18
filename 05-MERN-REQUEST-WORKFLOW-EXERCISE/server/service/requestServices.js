
const Request = require("../model/requestSchema");

const createRequest = async (userId, requestData) => {
  return await Request.create({
    user: userId,
    ...requestData,
    status: "DRAFT"
  });
};

const getMyRequests = async (userId) => {
  return await Request.find({
    user: userId,
    isDeleted: false
  }).sort({ createdAt: -1 });
};

const getAllRequests = async () => {
  return await Request.find({
    status: { $ne: "DRAFT" },
    isDeleted: false
  })
    .populate("user", "name email")
    .sort({ createdAt: -1 });
};

const getRequestById = async (requestId, user) => {
  const request = await Request.findOne({
    _id: requestId,
    isDeleted: false
  }).populate("user", "name email");

  if (!request) {
    const error = new Error("Request not found");
    error.statusCode = 404;
    throw error;
  }

  const ownerId = request.user._id.toString();
  const currentUserId = user._id.toString();

  if (user.role !== "ADMIN" && ownerId !== currentUserId) {
    const error = new Error("Request not found");
    error.statusCode = 404;
    throw error;
  }

  if (user.role === "ADMIN" && request.status === "DRAFT") {
    const error = new Error("Request not found");
    error.statusCode = 404;
    throw error;
  }

  return request;
};

const updateDraft = async (requestId, userId, updateData) => {
  const request = await Request.findOne({
    _id: requestId,
    user: userId,
    isDeleted: false
  });

  if (!request || request.status !== "DRAFT") {
    const error = new Error("Draft request not found or cannot be edited");
    error.statusCode = 404;
    throw error;
  }

  const allowedFields = ["loanType", "amount", "tenureMonths", "purpose"];

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      request[field] = updateData[field];
    }
  });

  await request.save();
  return request;
};

const submitRequest = async (requestId, userId) => {
  const request = await Request.findOne({
    _id: requestId,
    user: userId,
    isDeleted: false
  });

  if (!request || request.status !== "DRAFT") {
    const error = new Error("Only draft requests can be submitted");
    error.statusCode = 409;
    throw error;
  }

  request.status = "PENDING";
  request.submittedAt = new Date();

  await request.save();
  return request;
};

const discardRequest = async (requestId, userId) => {
  const request = await Request.findOne({
    _id: requestId,
    user: userId,
    isDeleted: false
  });

  if (!request || request.status !== "DRAFT") {
    const error = new Error("Only draft requests can be discarded");
    error.statusCode = 409;
    throw error;
  }

  request.isDeleted = true;
  request.deletedAt = new Date();

  await request.save();
  return request;
};

const cancelRequest = async (requestId, userId) => {
  const request = await Request.findOne({
    _id: requestId,
    user: userId,
    isDeleted: false
  });

  if (!request || request.status !== "PENDING") {
    const error = new Error("Only pending requests can be cancelled");
    error.statusCode = 409;
    throw error;
  }

  request.status = "CANCELLED";

  await request.save();
  return request;
};

const reviewRequest = async (requestId, adminId, status, remarks) => {
  if (!["APPROVED", "REJECTED"].includes(status)) {
    const error = new Error("Invalid review status");
    error.statusCode = 400;
    throw error;
  }

  const request = await Request.findOne({
    _id: requestId,
    isDeleted: false
  });

  if (!request || request.status !== "PENDING") {
    const error = new Error("Only pending requests can be reviewed");
    error.statusCode = 409;
    throw error;
  }

  request.status = status;
  request.reviewedBy = adminId;
  request.remarks = remarks || "";
  request.reviewedAt = new Date();

  await request.save();
  return request;
};

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  updateDraft,
  submitRequest,
  discardRequest,
  cancelRequest,
  reviewRequest
};

