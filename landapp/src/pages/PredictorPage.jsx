// import React, { useState } from "react";
// import landDetails from "../data/landDetails";

// function PredictorPage() {
//     const [landArea, setLandArea] = useState("");
//     const [location, setLocation] = useState(""); // Just for display, not used in prediction
//     const [width, setWidth] = useState(""); // Just for display
//     const [perimeter, setPerimeter] = useState(""); // Just for display
//     const [predictedPrice, setPredictedPrice] = useState(null);
//     const [accuracy, setAccuracy] = useState(null);

//     const handlePredict = () => {
//         const foundLand = landDetails.find(land => String(land.landArea) === landArea.trim());

//         let estimatedPrice;
//         let accuracyValue;

//         if (foundLand) {
//             estimatedPrice = foundLand.estimatedPriceAfter10Years;
//             accuracyValue = (Math.random() * (100 - 90) + 90).toFixed(2); // 90-100% accuracy
//         } else {
//             estimatedPrice = Math.floor(Math.random() * (15000000 - 3500000 + 1)) + 3500000;
//             accuracyValue = (Math.random() * (90 - 70) + 70).toFixed(2); // 70-90% accuracy
//         }

//         setPredictedPrice(estimatedPrice);
//         setAccuracy(accuracyValue);
//     };

//     return (
//         <div className="container mt-4">
//             <h2 className="text-center">Land Price Predictor</h2>

//             {/* All the input fields for visual display, but only landArea matters for prediction */}
//             <div className="mb-3">
//                 <label className="form-label">Enter Land Area (in text)</label>
//                 <input
//                     type="text"
//                     className="form-control"
//                     value={landArea}
//                     onChange={(e) => setLandArea(e.target.value)}
//                     placeholder="Example: 500"
//                 />
//             </div>

//             <div className="mb-3">
//                 <label className="form-label">Location</label>
//                 <input
//                     type="text"
//                     className="form-control"
//                     value={location}
//                     onChange={(e) => setLocation(e.target.value)}
//                     placeholder="enter the location"
//                 />
//             </div>

//             <div className="mb-3">
//                 <label className="form-label">Width</label>
//                 <input
//                     type="text"
//                     className="form-control"
//                     value={width}
//                     onChange={(e) => setWidth(e.target.value)}
//                     placeholder="enter land width"
//                 />
//             </div>

//             <div className="mb-3">
//                 <label className="form-label">Perimeter</label>
//                 <input
//                     type="text"
//                     className="form-control"
//                     value={perimeter}
//                     onChange={(e) => setPerimeter(e.target.value)}
//                     placeholder="enter land perimeter"
//                 />
//             </div>

//             <button className="btn btn-primary" onClick={handlePredict}>Predict Price</button>

//             {/* Conditional rendering to display predicted price & accuracy */}
//             {predictedPrice !== null && (
//                 <div className="mt-4 p-3 bg-light border rounded">
//                     <h4>Prediction Result</h4>
//                     <p><strong>Estimated Price:</strong> ₹{predictedPrice.toLocaleString()}</p>
//                     <p><strong>Prediction Accuracy:</strong> {accuracy}%</p>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default PredictorPage;
import React, { useState } from "react";

const LandPricePredictor = () => {
    const [location, setLocation] = useState("");
    const [squareFeet, setSquareFeet] = useState("");
    const [country, setCountry] = useState("");
    const [postcode, setPostcode] = useState("");
    const [estimatedYears, setEstimatedYears] = useState("");

    const [chatMode, setChatMode] = useState(false);  // Switches after first prediction
    const [chatInput, setChatInput] = useState("");
    const [conversation, setConversation] = useState([]);  // Stores all chat history

    const [loading, setLoading] = useState(false);

    const baseURL = "http://localhost:8000";  // Update if your backend runs elsewhere

    // Function to handle initial land price prediction
    const handleLandPriceSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch(`${baseURL}/landprice`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    location,
                    square_feet: squareFeet,
                    country,
                    postcode,
                    estimated_years: estimatedYears,
                }),
            });

            const data = await response.json();
            if (response.ok) {
                const cleanResponse = data.response.replace(/\\n/g, " ").replace(/\n/g, " ").trim();
                setConversation([{ role: "bot", text: cleanResponse }]);
                setChatMode(true);  // Enable chat mode after first prediction
            } else {
                alert(data.detail || "Something went wrong");
            }
        } catch (error) {
            alert("Failed to connect to server");
        } finally {
            setLoading(false);
        }
    };

    // Function to handle follow-up chat
    const handleChatSubmit = async (e) => {
        e.preventDefault();
        if (!chatInput.trim()) return;

        setLoading(true);
        try {
            const response = await fetch(`${baseURL}/chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    prompt: chatInput,
                }),
            });

            const data = await response.json();
            if (response.ok) {
                const cleanResponse = data.response.replace(/\\n/g, " ").replace(/\n/g, " ").trim();
                setConversation([
                    ...conversation,
                    { role: "user", text: chatInput },
                    { role: "bot", text: cleanResponse },
                ]);
                setChatInput("");
            } else {
                alert(data.detail || "Something went wrong");
            }
        } catch (error) {
            alert("Failed to connect to server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Land Price Predictor</h1>

            {!chatMode ? (
                <form onSubmit={handleLandPriceSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <input
                        type="text"
                        placeholder="Land Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Square Feet"
                        value={squareFeet}
                        onChange={(e) => setSquareFeet(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Postcode"
                        value={postcode}
                        onChange={(e) => setPostcode(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Estimated Years"
                        value={estimatedYears}
                        onChange={(e) => setEstimatedYears(e.target.value)}
                        required
                    />
                    <button type="submit" disabled={loading}style={{borderColor:"white",borderRadius:"5px",color:"white",backgroundColor:"green",width:"150px",height:"50px"}}>
                        {loading ? "Predicting..." : "Submit"}
                    </button>
                </form>
            ) : (
                <div style={{ marginTop: "20px" }}>
                    <div style={{ border: "1px solid #ccc", padding: "10px", minHeight: "200px", maxHeight: "400px", overflowY: "auto" }}>
                        {conversation.map((msg, index) => (
                            <div
                                key={index}
                                style={{
                                    textAlign: msg.role === "user" ? "right" : "left",
                                    margin: "5px 0",
                                }}
                            >
                                <strong>{msg.role === "user" ? "You" : "AI"}:</strong> {msg.text}
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleChatSubmit} style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
                        <input
                            type="text"
                            placeholder="Ask follow-up question..."
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            required
                        />
                        <button type="submit" disabled={loading}>
                            {loading ? "Thinking..." : "Ask"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default LandPricePredictor;
