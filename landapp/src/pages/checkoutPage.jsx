import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CheckoutPage({ cart, setCart }) {
    const navigate = useNavigate();
    const [showConfirmation, setShowConfirmation] = useState(false);

    const handleBook = (location) => {
        const updatedCart = cart.map((land) =>
            land.location === location ? { ...land, booked: !land.booked } : land
        );
        setCart(updatedCart);
    };

    const handleConfirm = () => {
        setShowConfirmation(true);
        setTimeout(() => {
            setCart([]);  // Clear the cart
            navigate("/");  // Redirect to home
        }, 2000);
    };

    return (
        <div style={pageStyle}>
            <h2 style={titleStyle}>Checkout</h2>
            {cart.length === 0 ? (
                <p style={emptyCartStyle}>No lands added to cart.</p>
            ) : (
                <div style={tableContainerStyle}>
                    <table style={tableStyle}>
                        <thead>
                            <tr style={headerRowStyle}>
                                <th style={thStyle}>Location</th>
                                <th style={thStyle}>Area (sq. ft.)</th>
                                <th style={thStyle}>Price Now</th>
                                <th style={thStyle}>Status</th>
                                <th style={thStyle}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.map((land, index) => (
                                <tr key={index} style={rowStyle}>
                                    <td style={tdStyle}>{land.location}</td>
                                    <td style={tdStyle}>{land.squareFeet}</td>
                                    <td style={tdStyle}>₹{land.priceNow.toLocaleString()}</td>
                                    <td style={tdStyle}>
                                        {land.booked ? "Booked" : "Not Booked"}
                                    </td>
                                    <td style={tdStyle}>
                                        <button
                                            style={land.booked ? unbookButtonStyle : bookButtonStyle}
                                            onClick={() => handleBook(land.location)}
                                        >
                                            {land.booked ? "Unbook" : "Book"}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Confirmation Button */}
            {cart.length > 0 && (
                <button style={confirmButtonStyle} onClick={handleConfirm}>
                    Confirm Booking
                </button>
            )}

            {/* Confirmation Tick */}
            {showConfirmation && (
                <div style={confirmationStyle}>
                    ✅ Booking Confirmed! Redirecting to Home...
                </div>
            )}

            <button style={backButtonStyle} onClick={() => navigate("/")}>
                Back to Land Buying
            </button>
        </div>
    );
}

// Inline Styles
const pageStyle = {
    backgroundColor: "#fff",
    minHeight: "100vh",
    padding: "20px",
    boxSizing: "border-box",
    fontFamily: "'Inter', sans-serif"
};

const titleStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px"
};

const emptyCartStyle = {
    fontSize: "16px",
    color: "#555"
};

const tableContainerStyle = {
    overflowX: "auto"
};

const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};

const headerRowStyle = {
    backgroundColor: "#f4f4f4",
    textAlign: "left"
};

const thStyle = {
    padding: "12px",
    border: "1px solid #ddd",
    fontWeight: "bold"
};

const tdStyle = {
    padding: "12px",
    border: "1px solid #ddd"
};

const rowStyle = {
    backgroundColor: "#fff"
};

const bookButtonStyle = {
    padding: "8px 12px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
};

const unbookButtonStyle = {
    padding: "8px 12px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
};

const confirmButtonStyle = {
    padding: "12px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "20px",
    display: "block"
};

const backButtonStyle = {
    padding: "10px 15px",
    backgroundColor: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px"
};

const confirmationStyle = {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#e7f4e4",
    color: "#2d7d2d",
    fontWeight: "bold",
    borderRadius: "5px",
    textAlign: "center",
    fontSize: "16px"
};

export default CheckoutPage;
