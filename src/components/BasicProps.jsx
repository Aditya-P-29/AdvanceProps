import React from "react";
import { useState } from "react";

// ✅ Reusable Button component
// Accepts props: text, color, size, onClick, disabled
function Button({ text, color, size, onClick, disabled }) {
  return (
    <button
      onClick={onClick}              // function to run when button is clicked
      disabled={disabled}            // disables button if true
      className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 
        ${size === "small" ? "text-sm px-2 py-1" : ""}          // small size styling
        ${size === "large" ? "text-lg px-8 py-3" : ""}          // large size styling
        ${color === "primary" ? "bg-blue-500 hover:bg-blue-700 text-white " : ""}   // primary color
        ${color === "secondary" ? "bg-gray-500 hover:bg-gray-700 text-white " : ""} // secondary color
        ${color === "danger" ? "bg-red-500 hover:bg-red-700 text-white " : ""}      // danger color
        ${color === "success" ? "bg-green-500 hover:bg-green-700 text-white " : ""} // success color
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}            // disabled styling
      `}
    >
      {text}   {/* button label */}
    </button>
  );
}

// ✅ Demo component showing how props work
function BasicProps() {
  const [clickCount, setClickCount] = useState(0); // state to track clicks

  return (
    <section className="bg-white p-8 rounded-xl shadow-2xl">
      <h2 className="font-bold text-2xl underline">Basic Props :</h2>
      <p className="text-lg mt-4">
        Props are passed like attributes to a component. 
        It can be used for passing simple values (like string, numbers, boolean).
      </p>

      {/* Example 1: Different colors */}
      <div className="space-y-4 mt-8">
        <h3 className="text-xl font-semibold mb-3 text-gray-700">Different colors</h3>
        <div className="flex flex-wrap gap-4">
          <Button text="Primary button" color="primary" onClick={() => setClickCount(clickCount + 1)} />
          <Button text="Danger button" color="danger" onClick={() => setClickCount(clickCount + 1)} />
          <Button text="Secondary button" color="secondary" onClick={() => setClickCount(clickCount + 1)} />
          <Button text="Success button" color="success" onClick={() => setClickCount(clickCount + 1)} />
        </div>
      </div>

      {/* Example 2: Different sizes */}
      <div className="space-y-4 mt-8">
        <h3 className="text-xl font-semibold mb-3 text-gray-700">Different sizes</h3>
        <div className="flex flex-wrap gap-4">
          <Button text="Small" color="primary" size="small" onClick={() => setClickCount(clickCount + 1)} />
          <Button text="Danger button" color="danger" size="large" onClick={() => setClickCount(clickCount + 1)} />
          <Button text="Secondary button" color="secondary" disabled={true} onClick={() => setClickCount(clickCount + 1)} />
          <Button text="Success button" color="success" onClick={() => setClickCount(clickCount + 1)} />
        </div>
      </div>

      {/* Example 3: Disabled state */}
      <div className="space-y-4 mt-8">
        <h3 className="text-xl font-semibold mb-3 text-gray-700">Disabled State</h3>
        <div className="flex flex-wrap gap-4">
          <Button text="Enabled button" color="primary" disabled={false} onClick={() => alert("This should not fire")} />
          <Button text="Disabled button" color="danger" disabled={true} onClick={() => setClickCount(clickCount + 1)} />
        </div>
      </div>

      {/* Click counter display */}
      <div className="mt-6 p-4 bg-blue-100 rounded-lg">
        <p className="text-lg font-medium text-gray-700">
          Click Count :{" "}
          <span className="text-blue-600 font-bold">{clickCount}</span>
        </p>
      </div>
    </section>
  );
}

export default BasicProps;