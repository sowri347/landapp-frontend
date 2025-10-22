import React from 'react';

const HomePage = () => {
    const containerStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        padding: '100px 40px 40px', // Added top padding to avoid navbar overlap
        boxSizing: 'border-box',
        fontFamily: "'Inter', sans-serif",
        backgroundColor: '#f9f9f9',
    };

    const leftSectionStyle = {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingRight: '20px',
        maxWidth: '50%',
    };

    const headingStyle = {
        fontSize: '3rem',
        fontWeight: 'bold',
        color: '#007bff',
        marginBottom: '20px',
    };

    const paragraphStyle = {
        fontSize: '1.2rem',
        color: '#444',
        lineHeight: '1.6',
    };

    const imageSectionStyle = {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: '50%',
    };

    const imageStyle = {
        width: '100%',
        maxHeight: '80vh',
        objectFit: 'cover',
        borderRadius: '10px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    };

    return (
        <div style={containerStyle}>
            <div style={leftSectionStyle}>
                <h1 style={headingStyle}>Welcome to Tamil Nadu Land Price Predictor</h1>
                <p style={paragraphStyle}>
                    Explore Tamil Nadu's land market with ease. Our powerful predictor combines market trends, regional data, and advanced modeling to estimate land prices — empowering you to make smarter investment decisions.
                </p>
                <p style={paragraphStyle}>
                    Whether you're a buyer, investor, or researcher, we've got the insights you need to navigate Tamil Nadu's dynamic land economy.
                </p>
            </div>
            <div style={imageSectionStyle}>
                <img 
                    src="https://miro.medium.com/v2/resize:fit:1400/0*cDRFtpTiOJFrfzS5.jpg" 
                    alt="Land Market Trends"
                    style={imageStyle}
                />
            </div>
        </div>
    );
};

export default HomePage;
