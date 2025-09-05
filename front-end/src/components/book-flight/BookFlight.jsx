import axios from "axios";
import React from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "./BookFlight.css"; // Separate CSS

const BookFlight = () => {
  const tickets = useSelector((state) => state.ticket || []);
  const navigate = useNavigate();

  // Calculate total price
  const totalPrice = tickets.reduce((sum, t) => {
    const price = parseFloat(t.ticketPrice?.economy || 0);
    return sum + price;
  }, 0);

  const checkout = async (ticketList) => {
    const destinations = ticketList.map(t => t.to).join(", ");
    
    try {
      // TODO: Replace with real API endpoint
      // await axios.post(`${import.meta.env.VITE_API_URL}/api/bookings`, { tickets: ticketList });
      toast.success(`Booking confirmed! Happy journey to ${destinations}! ✈️`);
      navigate("/home");
    } catch (error) {
      toast.error("Something went wrong during booking. Please try again.");
      console.error("Checkout error:", error);
    }
  };

  return (
    <div className="book-flight-page">
      <div className="booking-container">
        <h2 className="booking-heading">🎟️ Booking Summary</h2>

        {tickets.length === 0 ? (
          <><div className="grab-flight">
            <p className="empty-state">No tickets in your cart.</p><Link to={'/home'}><button className="btn btn-primary">Grab a flight?</button></Link></div></>
        ) : (
          <>
            <div className="tickets-list">
              {tickets.map((ticket, index) => (
                <div className="ticket-card" key={index}>
                  <div className="ticket-header">
                    <h3>{ticket.flightName}</h3>
                    <span className="flight-number">{ticket.flightNumber}</span>
                  </div>

                  <div className="ticket-body">
                    <div className="ticket-row">
                      <strong>From:</strong>
                      <span>{ticket.from}</span>
                    </div>
                    <div className="ticket-row">
                      <strong>To:</strong>
                      <span>{ticket.to}</span>
                    </div>
                    <div className="ticket-row">
                      <strong>Departure:</strong>
                      <span>
                        {ticket.journeyDateTime
                          ? new Date(ticket.journeyDateTime).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "N/A"}
                      </span>
                    </div>
                    <div className="ticket-row">
                      <strong>Class:</strong>
                      <span>Economy</span>
                    </div>
                    <div className="ticket-row">
                      <strong>Status:</strong>
                      <span className={`status ${ticket.status?.toLowerCase()}`}>
                        {ticket.status}
                      </span>
                    </div>
                    <div className="ticket-row price-row">
                      <strong>Price:</strong>
                      <span className="price">
                        ₹{Number(ticket.ticketPrice?.economy || 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Booking Summary */}
            <div className="booking-summary">
              <div className="summary-row total">
                <strong>Total Amount</strong>
                <span className="total-amount">₹{totalPrice.toLocaleString()}</span>
              </div>

              <div className="summary-actions">
                <button className="btn btn-secondary" onClick={() => navigate(-1)}>
                  Back
                </button>
                <button className="btn btn-primary" onClick={() => checkout(tickets)}>
                  Confirm Booking
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default BookFlight;