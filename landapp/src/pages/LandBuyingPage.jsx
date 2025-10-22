import React, { useState } from 'react';
import landDetails from '../data/landDetails';
import { useNavigate } from "react-router-dom";

function LandBuyingPage({ cart, setCart }) {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    // Add to Cart
    const addToCart = (land) => {
        if (!cart.find(item => item.location === land.location)) {
            setCart([...cart, land]);
        }
    };

    // Remove from Cart
    const removeFromCart = (land) => {
        setCart(cart.filter(item => item.location !== land.location));
    };

    // Filter lands by search
    const filteredLands = landDetails.filter(land =>
        land.location.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={pageStyle}>
            {/* Search Bar */}
            <div style={searchBarContainerStyle}>
                <input
                    type="text"
                    placeholder="Search by location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={searchBarStyle}
                />
            </div>

            {/* Land Cards */}
            <div style={rowStyle}>
                {filteredLands.map((land, index) => (
                    <div key={index} style={colStyle}>
                        <div style={cardStyle}>
                            <div style={cardBodyStyle}>
                                <h5 style={cardTitleStyle}>{land.location}</h5>
                                <p style={cardTextStyle}>
                                    <strong>Country:</strong> {land.country}<br />
                                    <strong>Area:</strong> {land.squareFeet} sq. ft.<br />
                                    <strong>Price Now:</strong> ₹{land.priceNow.toLocaleString()}
                                </p>
                                {cart.find(item => item.location === land.location) ? (
                                    <button
                                        style={removeButtonStyle}
                                        onClick={() => removeFromCart(land)}
                                    >
                                        Remove from Booking Cart
                                    </button>
                                ) : (
                                    <button
                                        style={addButtonStyle}
                                        onClick={() => addToCart(land)}
                                    >
                                        Add to Booking Cart
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Floating Checkout Button */}
            {cart.length > 0 && (
                <div style={floatingButtonStyle}>
                    <button style={checkoutButtonStyle} onClick={() => navigate("/checkout")}>
                        Go to Checkout ({cart.length})
                    </button>
                </div>
            )}
        </div>
    );
}

// Inline Styles
const pageStyle = {
    backgroundColor: "#fff",
    minHeight: "100vh",
    padding: "20px",
    boxSizing: "border-box"
};

const searchBarContainerStyle = {
    marginBottom: "20px",
    textAlign: "center"
};

const searchBarStyle = {
    padding: "10px",
    width: "50%",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "5px"
};

const rowStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-around"
};

const colStyle = {
    flex: "0 1 30%",
    marginBottom: "20px"
};

const cardStyle = {
    backgroundColor: "#f9f9f9",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    overflow: "hidden",
    height: "100%",
    display: "flex",
    flexDirection: "column"
};

const cardBodyStyle = {
    padding: "15px",
    textAlign: "left"
};

const cardTitleStyle = {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "10px"
};

const cardTextStyle = {
    fontSize: "14px",
    marginBottom: "10px",
    lineHeight: "1.5"
};

const addButtonStyle = {
    padding: "10px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    width: "100%",
    fontSize: "14px"
};

const removeButtonStyle = {
    padding: "10px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    width: "100%",
    fontSize: "14px"
};

const floatingButtonStyle = {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: 1000
};

const checkoutButtonStyle = {
    padding: "12px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px"
};

export default LandBuyingPage;
