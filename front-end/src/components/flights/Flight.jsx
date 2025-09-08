import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ArrowLeftRight, Plane, Clock, Calendar, Users, Briefcase } from "lucide-react";
import "./Flight.css";
import { useDispatch } from "react-redux";
import { bookTicket } from "../../store/ticketSlice";

const Flight = () => {
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const flightFetch = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/flights`);
        setFlights(res.data.data);
      } catch (error) {
        console.log(error);
        alert("Can't fetch flight");
      } finally {
        setLoading(false);
      }
    };

    flightFetch();
  }, []);

  const dateArray = [];
  const timeArray = [];

  flights.forEach((f) => {
    if (f && f.journeyDateTime) {
      const date = new Date(f.journeyDateTime);
      const datePart = date.toISOString().slice(0, 10);
      dateArray.push(datePart);
    } else {
      console.error("Invalid journeyDateTime for flight:", f);
    }
  });

  flights.forEach((flight) => {
    if (flight && flight.arrivalTime) {
      const date = new Date(flight.arrivalTime);
      const time = date.toTimeString().slice(0, 5);
      timeArray.push(time);
    }
  });

  const book = (flight) => {
    console.log(flight);
    
    dispatch(bookTicket(flight));
    navigate('/book-flight');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="loader"></div>
      </div>
    );
  }

  console.log(flights);
  
  return (
    <div className="flights-page">
      <h1 className="flights-heading">✈️ Available Flights</h1>

      {flights.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No flights available at the moment.</p>
      ) : (
        <div className="flights-list">
          {flights.map((flight, i) => (
            <div key={i} className="flight-card">
              {/* Route & Airline */}
              <div className="flight-header">
                <div className="route">
                  <h3 className="city from">{flight.from}</h3>
                  <ArrowLeftRight size={20} className="mx-2 text-blue-500" />
                  <h3 className="city to">{flight.to}</h3>
                </div>
                <div className="airline">
                  <Plane size={18} className="mr-1" />
                  <span>{flight.flightName} ({flight.flightNumber})</span>
                </div>
              </div>

              <hr className="border-gray-200 my-2" />

              {/* Flight Details */}
              <div className="flight-body">
                <div className="flight-meta">
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{dateArray[i]}</span>
                  </div>
                  <div className="meta-item">
                    <Clock size={16} />
                    <span>Arrives: {timeArray[i]}</span>
                  </div>
                  <div className="meta-item">
                    <Briefcase size={16} />
                    <span>Luggage: {flight.luggageAllowance.checkIn}kg</span>
                  </div>
                  <div className="meta-item">
                    <Users size={16} />
                    <span>Eco: {flight.economySeats} | Bus: {flight.businessSeats}</span>
                  </div>
                </div>

                {/* Pricing & Action */}
                <div className="flight-action">
                  <div className="price-info">
                    <p className="price">
                      ₹{flight.ticketPrice.economy.toLocaleString()} <span>Starts</span>
                    </p>
                    {flight.businessSeats > 0 && (
                      <p className="price business">
                        ₹{flight.ticketPrice.business.toLocaleString()} <span>Business</span>
                      </p>
                    )}
                  </div>
                  <button className="book-btn" onClick={() => book(flight)}>
                    Book Now
                  </button>
                </div>
              </div>

              {/* Tags */}
              <div className="flight-tags">
                {flight.wifiAvailable && <span className="tag wifi">WiFi</span>}
                {flight.entertainmentAvailable && <span className="tag">Entertainment</span>}
                {flight.freeMeal && <span className="tag meal">Free Meal</span>}
                {flight.refundable ? (
                  <span className="tag refundable">Refundable</span>
                ) : (
                  <span className="tag non-refundable">Non-Refundable</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Flight;