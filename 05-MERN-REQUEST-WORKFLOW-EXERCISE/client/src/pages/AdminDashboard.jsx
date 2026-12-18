import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAllRequests, reviewRequest } from "../api/requestApi";

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [remarks, setRemarks] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadRequests = async () => {
    try {
      const response = await getAllRequests();
      setRequests(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleReview = async (id, status) => {
    setError("");
    setMessage("");

    try {
      await reviewRequest(id, {
        status,
        remarks: remarks[id] || "",
      });

      setMessage(`Request ${status.toLowerCase()} successfully.`);
      await loadRequests();
    } catch (err) {
      if (err.response?.status === 409) {
        setError("This request was already updated. Refreshing requests...");
        await loadRequests();
      } else {
        setError(err.response?.data?.message || "Review failed");
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (loading) {
    return <div className="loading">Loading requests...</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <div className="section-heading">
          <h2>Loan Requests</h2>
          <button className="secondary-button" onClick={loadRequests}>
            Refresh
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}
        {message && <p className="success-message">{message}</p>}

        {requests.length === 0 ? (
          <div className="empty-state">
            <h3>No requests available</h3>
            <p>Submitted loan requests will appear here.</p>
          </div>
        ) : (
          <div className="request-grid">
            {requests.map((request) => (
              <div className="request-card" key={request._id}>
                <div className="request-card-header">
                  <h3>{request.loanType} Loan</h3>
                  <span
                    className={`status-badge status-${request.status.toLowerCase()}`}
                  >
                    {request.status}
                  </span>
                </div>

                <p>
                  <strong>Customer:</strong> {request.user?.name || "N/A"}
                </p>
                <p>
                  <strong>Email:</strong> {request.user?.email || "N/A"}
                </p>
                <p className="loan-amount">
                  ₹{Number(request.amount).toLocaleString("en-IN")}
                </p>
                <p>
                  <strong>Tenure:</strong> {request.tenureMonths} months
                </p>
                <p>
                  <strong>Purpose:</strong> {request.purpose}
                </p>
                <p className="request-date">
                  <strong>Submitted:</strong>{" "}
                  {request.submittedAt
                    ? new Date(request.submittedAt).toLocaleString()
                    : "N/A"}
                </p>

                {request.remarks && (
                  <p>
                    <strong>Remarks:</strong> {request.remarks}
                  </p>
                )}

                {request.status === "PENDING" && (
                  <div className="review-section">
                    <textarea
                      placeholder="Enter review remarks (optional)"
                      maxLength={300}
                      value={remarks[request._id] || ""}
                      onChange={(e) =>
                        setRemarks((previous) => ({
                          ...previous,
                          [request._id]: e.target.value,
                        }))
                      }
                    />

                    <div className="request-actions">
                      <button
                        className="primary-button"
                        onClick={() =>
                          handleReview(request._id, "APPROVED")
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="danger-button"
                        onClick={() =>
                          handleReview(request._id, "REJECTED")
                        }
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;