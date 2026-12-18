
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  getMyRequests,
  createRequest,
  updateDraft,
  submitRequest,
  discardRequest,
  cancelRequest
} from "../api/requestApi";

const initialForm = {
  loanType: "PERSONAL",
  amount: "",
  tenureMonths: "",
  purpose: ""
};

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadRequests = async () => {
    try {
      const response = await getMyRequests();
      setRequests(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    const data = {
      ...formData,
      amount: Number(formData.amount),
      tenureMonths: Number(formData.tenureMonths)
    };

    try {
      if (editingId) {
        await updateDraft(editingId, data);
        setMessage("Draft updated successfully");
      } else {
        await createRequest(data);
        setMessage("Loan request created successfully");
      }

      resetForm();
      await loadRequests();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save request");

      if (err.response?.status === 409) {
        await loadRequests();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (request) => {
    setEditingId(request._id);
    setFormData({
      loanType: request.loanType,
      amount: request.amount,
      tenureMonths: request.tenureMonths,
      purpose: request.purpose
    });

    setError("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAction = async (action, id, successMessage) => {
    setError("");
    setMessage("");

    try {
      await action(id);
      setMessage(successMessage);

      if (editingId === id) {
        resetForm();
      }

      await loadRequests();
    } catch (err) {
      setError(err.response?.data?.message || "Action failed");

      if (err.response?.status === 409) {
        await loadRequests();
      }
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch {
      setError("Logout failed. Please try again.");
    }
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status.toLowerCase()}`;
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Loan Request Portal</h1>
          <p>Welcome, {user?.name}</p>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <section className="form-card">
          <h2>{editingId ? "Edit Draft" : "Apply for a Loan"}</h2>
          <p>Create a new loan request or save it as a draft.</p>

          {error && <div className="error-message">{error}</div>}
          {message && <div className="success-message">{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Loan Type</label>
              <select
                name="loanType"
                value={formData.loanType}
                onChange={handleChange}
                required
              >
                <option value="HOME">Home Loan</option>
                <option value="PERSONAL">Personal Loan</option>
                <option value="EDUCATION">Education Loan</option>
                <option value="VEHICLE">Vehicle Loan</option>
              </select>
            </div>

            <div className="form-group">
              <label>Loan Amount (₹)</label>
              <input
                type="number"
                name="amount"
                min="10000"
                max="10000000"
                placeholder="Enter amount"
                value={formData.amount}
                onChange={handleChange}
                required
              />
              <small>Minimum ₹10,000 and maximum ₹1,00,00,000</small>
            </div>

            <div className="form-group">
              <label>Tenure (Months)</label>
              <input
                type="number"
                name="tenureMonths"
                min="6"
                max="360"
                placeholder="Enter tenure"
                value={formData.tenureMonths}
                onChange={handleChange}
                required
              />
              <small>Choose between 6 and 360 months</small>
            </div>

            <div className="form-group">
              <label>Purpose</label>
              <textarea
                name="purpose"
                placeholder="Explain why you need this loan"
                minLength="10"
                maxLength="200"
                value={formData.purpose}
                onChange={handleChange}
                required
              />
              <small>10 to 200 characters</small>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="primary-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Draft"
                    : "Create Draft"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={resetForm}
                >
                  Cancel Editing
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="requests-section">
          <div className="section-heading">
            <h2>My Loan Requests</h2>
            <span>{requests.length} Requests</span>
          </div>

          {requests.length === 0 ? (
            <div className="empty-state">
              <h3>No loan requests yet</h3>
              <p>Create your first loan request above.</p>
            </div>
          ) : (
            <div className="request-grid">
              {requests.map((request) => (
                <article className="request-card" key={request._id}>
                  <div className="request-card-header">
                    <h3>{request.loanType} LOAN</h3>
                    <span className={getStatusClass(request.status)}>
                      {request.status}
                    </span>
                  </div>

                  <p className="loan-amount">
                    ₹{Number(request.amount).toLocaleString("en-IN")}
                  </p>

                  <p>
                    <strong>Tenure:</strong> {request.tenureMonths} months
                  </p>

                  <p>
                    <strong>Purpose:</strong> {request.purpose}
                  </p>

                  {request.remarks && (
                    <p>
                      <strong>Admin Remarks:</strong> {request.remarks}
                    </p>
                  )}

                  <p className="request-date">
                    Created: {new Date(request.createdAt).toLocaleDateString()}
                  </p>

                  <div className="request-actions">
                    {request.status === "DRAFT" && (
                      <>
                        <button
                          className="secondary-button"
                          onClick={() => handleEdit(request)}
                        >
                          Edit
                        </button>

                        <button
                          className="primary-button"
                          onClick={() =>
                            handleAction(
                              submitRequest,
                              request._id,
                              "Loan request submitted successfully"
                            )
                          }
                        >
                          Submit
                        </button>

                        <button
                          className="danger-button"
                          onClick={() => {
                            if (window.confirm("Discard this draft?")) {
                              handleAction(
                                discardRequest,
                                request._id,
                                "Draft discarded successfully"
                              );
                            }
                          }}
                        >
                          Discard
                        </button>
                      </>
                    )}

                    {request.status === "PENDING" && (
                      <button
                        className="danger-button"
                        onClick={() => {
                          if (window.confirm("Cancel this loan request?")) {
                            handleAction(
                              cancelRequest,
                              request._id,
                              "Loan request cancelled successfully"
                            );
                          }
                        }}
                      >
                        Cancel Request
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default UserDashboard;
