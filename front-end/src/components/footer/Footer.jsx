import React from "react";
import "./Footer.css";
import { Facebook, Instagram, Linkedin, TwitterIcon } from "lucide-react";

const Footer = () => {
  return (
    <div>
      <div className="footer-container">
        <section>
          <h6>FLIGHTDECK360</h6>
          <p>
            About Us, Investor Relations, Careers, Sustainability, MMT
            Foundation, Legal Notices, CSR Policy & Committee, myPartner -
            Travel Agent Portal, List your hotel, Partners- Redbus, Partners-
            Goibibo, Advertise with Us, Holiday-Franchise
          </p>
        </section>

        <section>
          <h6>ABOUT THE SITE</h6>
          <p>
            Customer Support, MMT Black Loyalty Program, Payment Security,
            Privacy Policy, Cookie Policy, User Agreement, Terms of Service,
            Franchise Offices, Make A Payment, Work From Home, Escalation
            Channel
          </p>
        </section>

        <section>
          <h6>PRODUCT OFFERING</h6>
          <p>
            Flights, International Flights, Charter Flights, Hotels,
            International Hotels, Homestays and Villas, Activities, Holidays In
            India, International Holidays, Book Hotels From UAE, myBiz for
            Corporate Travel, Book Online Cabs, Book Bus Tickets, Book Train
            Tickets, Cheap Tickets to India, Book Flights From US, Book Flights
            From UAE, Trip Planner, Forex Card, Buy Foreign Currency, Travel
            Insurance, Travel Insurance for Schengen Visa, Travel Insurance for
            Asia, Travel Insurance Thailand, Travel Insurance For UAE, Travel
            Insurance For Indonesia, Travel Insurance For Vietnam, Travel
            Insurance For Europe, Travel Insurance For USA, Travel Insurance for
            Singapore, Travel Insurance for Malaysia, Travel Insurance for Sri
            Lanka, Travel Insurance for United Kingdom, Travel Insurance for
            Canada, Gift Cards, Gift, Wedding Gift, Anniversary Gift, Birthday
            Gift, Diwali Gift, Valentines Gift, Farewell Gift, Christmas Gift,
            New Year Gift, Trip Ideas, Travel Blog, PNR Status, MakeMyTrip
            Advertising Solutions, One Way Cab, Travel Credit Card
          </p>
        </section>

        <section>
          <h6>VISA OFFERING</h6>
          <p>
            Dubai Visa, Indonesia Visa, Sri Lanka Visa, Malaysia Visa, Thailand
            Visa, China Visa, Singapore Visa, Vietnam Visa, Australia Visa,
            Georgia Visa, Hongkong Visa, Japan Visa
          </p>
        </section>

        <section>
          <h6>CORPORATE TRAVEL</h6>
          <p>
            Business Travel, Corporate Travel, Corporate Travel Management,
            Corporate Travel Solution, Corporate Hotel Booking, Corporate Flight
            Booking, Expense Management, Corporate Expense Management, GST on
            Hotel Rooms, GST on Flight Tickets, Business Travel for SME, GST
            Invoice for International flights, GST Invoice for Bus, GST on Train
            Tickets, T&E (Travel & Expense), myBiz - Best Business Travel
            Platform, GST Invoice for Corporate Travel, myBiz for Small
            Business, Free cancellation on International Flights
          </p>
        </section>
      </div>

      <div className="social-links">
        <div className="links">
          <a href=""><Instagram size={40} /></a> <a href=""><TwitterIcon size={40} /></a>
          <a href=""><Linkedin size={40} /></a> <a href=""> <Facebook size={40} /></a>
        </div>
        <div>
          <p className="copy-rights">&copy; 2025 FLIGHTDECK360 PVT.LTD</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
