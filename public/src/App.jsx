import { useState } from 'react';

function App() {
  const [selectedPlatform, setSelectedPlatform] = useState('');
  const [audienceInput, setAudienceInput] = useState('');
  // 1. Add state for error messages
  const [errorMessage, setErrorMessage] = useState('');

  async function handleGenerateContent() {
    // Reset error state on new attempt
    setErrorMessage('');

    const requestData = {
      platform: selectedPlatform, 
      targetAudience: audienceInput 
    };

    try {
      const response = await fetch("http://localhost:8000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      console.log("Success:", data);

    } catch (error) {
      // 2. Set the error state instead of using document.getElementById
      setErrorMessage("⚠️ Failed to connect to backend. Make sure your Python server is running on http://localhost:8000");
    }
  }

  return (
    <div>
      <label>Platform</label>
      <select value={selectedPlatform} onChange={(e) => setSelectedPlatform(e.target.value)}>
        <option value="">Select a platform...</option>
        <option value="LinkedIn">LinkedIn</option>
        <option value="Twitter">Twitter</option>
      </select>

      <label>Target Audience</label>
      <input 
        type="text" 
        value={audienceInput}
        onChange={(e) => setAudienceInput(e.target.value)}
        placeholder="e.g. Software Engineering"
      />

      <button onClick={handleGenerateContent}>✨ Generate Content</button>

      {/* 3. Conditional Rendering: Only show the box if there is an error */}
      {errorMessage && (
        <div className="error-box">
          <p className="text-red-600">{errorMessage}</p>
        </div>
      )}
    </div>
  );
}

export default App;