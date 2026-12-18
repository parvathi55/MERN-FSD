
const requestService = require("../service/requestServices");

const checkUserRole = (req, res) => {
  if (req.user.role !== "USER") {
    res.status(403).json({
      success: false,
      message: "User access required"
    });
    return false;
  }
  return true;
};

const createRequest = async (req, res, next) => {
  try {
    if (!checkUserRole(req, res)) return;

    const { loanType, amount, tenureMonths, purpose } = req.body;

    const request = await requestService.createRequest(req.user._id, {
      loanType, amount, tenureMonths, purpose
    });

    res.status(201).json({
      success: true,
      message: "Loan request created successfully",
      data: request
    });
  } catch (error) {
    next(error);
  }
};

const getMyRequests = async (req, res, next) => {
  try {
    if (!checkUserRole(req, res)) return;

    const requests = await requestService.getMyRequests(req.user._id);

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests
    });
  } catch (error) {
    next(error);
  }
};

const getAllRequests = async (req, res, next) => {
  try {
    if (req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Admin access required"
      });
    }

    const requests = await requestService.getAllRequests();

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests
    });
  } catch (error) {
    next(error);
  }
};

const getRequestById = async (req, res, next) => {
  try {
    const request = await requestService.getRequestById(
      req.params.id,
      req.user
    );

    res.status(200).json({
      success: true,
      data: request
    });
  } catch (error) {
    next(error);
  }
};

const updateDraft = async (req, res, next) => {
  try {
    if (!checkUserRole(req, res)) return;

    const request = await requestService.updateDraft(
      req.params.id,
      req.user._id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Draft updated successfully",
      data: request
    });
  } catch (error) {
    next(error);
  }
};

const submitRequest = async (req, res, next) => {
  try {
    if (!checkUserRole(req, res)) return;

    const request = await requestService.submitRequest(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Loan request submitted successfully",
      data: request
    });
  } catch (error) {
    next(error);
  }
};

const discardRequest = async (req, res, next) => {
  try {
    if (!checkUserRole(req, res)) return;

    await requestService.discardRequest(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Draft discarded successfully"
    });
  } catch (error) {
    next(error);
  }
};

const cancelRequest = async (req, res, next) => {
  try {
    if (!checkUserRole(req, res)) return;

    const request = await requestService.cancelRequest(
      req.params.id,
      req.user._id
    );

    res.status(200).json({
      success: true,
      message: "Loan request cancelled successfully",
      data: request
    });
  } catch (error) {
    next(error);
  }
};

const reviewRequest = async (req, res, next) => {
  try {
    if (req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Admin access required"
      });
    }

    const { status, remarks } = req.body;

    if (remarks && remarks.length > 300) {
      return res.status(400).json({
        success: false,
        message: "Remarks cannot exceed 300 characters"
      });
    }

    const request = await requestService.reviewRequest(
      req.params.id,
      req.user._id,
      status,
      remarks
    );

    res.status(200).json({
      success: true,
      message: `Loan request ${status.toLowerCase()} successfully`,
      data: request
    });
  } catch (error) {
    next(error);
  }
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

