import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaCalculator, FaShoppingCart } from 'react-icons/fa';

const Navbar = ({ cart }) => {
    const navbarStyle = {
        backgroundColor: '#111',
        color: 'white',
        padding: '0 30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '65px', // Fixed height
        zIndex: 1000,
        fontFamily: 'Arial, sans-serif',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
        boxSizing: 'border-box',
    };

    const logoStyle = {
        fontWeight: 'bold',
        fontSize: '22px', // Slightly larger
        display: 'flex',
        alignItems: 'center',
        fontFamily: "'Poppins', sans-serif", // Modern font
    };

    const navLinksContainer = {
        display: 'flex',
        alignItems: 'center',
        gap: '25px', // Spacing between links
    };

    const linkStyle = {
        color: 'white',
        textDecoration: 'none',
        fontSize: '17px', // Larger than default
        fontWeight: '500', // Slight boldness
        fontFamily: "'Poppins', sans-serif", // Same modern font
        display: 'flex',
        alignItems: 'center',
        gap: '6px', // Space between icon and text
        transition: 'color 0.3s ease',
    };

    const iconStyle = {
        fontSize: '16px',
    };

    return (
        <div style={navbarStyle}>
            {/* Logo */}
            <div style={logoStyle}>
                <FaHome style={{ marginRight: '8px' }} />
                Land Price Predictor
            </div>

            {/* Navigation Links */}
            <div style={navLinksContainer}>
                <Link to="/" style={linkStyle}>
                    Home
                </Link>
                <Link to="/land" style={linkStyle}>
                    <FaInfoCircle style={iconStyle} />
                    Land Info
                </Link>
                <Link to="/predictor" style={linkStyle}>
                    <FaCalculator style={iconStyle} />
                    Predictor
                </Link>
                <Link to="/checkout" style={linkStyle}>
                    <FaShoppingCart style={iconStyle} />
                    Checkout ({cart?.length || 0})
                </Link>
            </div>
        </div>
    );
};

export default Navbar;


