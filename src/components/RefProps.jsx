import { useRef, forwardRef } from "react";

//input component that accept a ref prop
const CustomInput = forwardRef(({ label, placeholder, className }, ref) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-2">{label}</label>
      <input
        type="text"
        ref={ref}
        placeholder={placeholder}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      />
    </div>
  );
}); //forwardRef is a higher order function

CustomInput.displayName = "CustomInput"; //for debugging

function RefProps() {
  const inputRef = useRef(null); //initial value
  const secondInputRef = useRef(null);

  const focusInput = () => {
    inputRef.current?.focus(); //access DOM element directtly
  };

  const getInputValue = () => {
    if (inputRef.current) {
      alert(`Input value: ${inputRef.current.value}`);
    }
  };

  const clearInput = () => {//clear
    if (inputRef.current) {
      inputRef.current.value = ""; //set value to empty
      inputRef.current.focus();
    }
  };

  const focusSecondInput = () => {
    secondInputRef.current?.focus();
  };

  return (
    <section className="p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl underline font-bold">Ref Props:</h2>
      <p className="text-lg mt-5 mb-5">
        Unlike normal props(which are just data), ref props give you a way to
        imperatively interact with elements. When you want a component to
        remember some information , but you don't want that information to
        trigger new renders , then you use a ref.
      </p>
      <div>
        <div>
          <h3 className='font-semibold mb-5'>Try it out:</h3>
          <CustomInput
            ref={inputRef}
            label="First input with ref"
            placeholder="type something"
          />
          <CustomInput
            ref={secondInputRef}
            label="Second input with ref"
            placeholder="type something else..."
          />
          <div className="flex flex-wrap gap-3 mt-4">
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition"
              onClick={focusInput}
            >
              Focus first input
            </button>

            <button
              className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition"
              onClick={focusSecondInput}
            >
              Focus second input
            </button>

             <button
              className="px-4 py-2 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition"
              onClick={getInputValue}
            >
              Get first input
            </button>

            <button
              className="px-4 py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-600 transition"
              onClick={clearInput}
            >
              Clear first input
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RefProps;
