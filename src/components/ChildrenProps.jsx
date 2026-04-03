// ✅ Card component
// Accepts props: children (JSX content), title (string), color (string with default "blue")
function Card({ children, title, color = "blue" }) {
  // Define Tailwind classes for different color themes
  const colorClasses = {
    blue: "border-blue-800 bg-blue-400",
    green: "border-green-800 bg-green-400",
    purple: "border-purple-800 bg-purple-400",
    red: "border-red-800 bg-red-400",
  };

  return (
    <div
      // Apply border + background color based on the `color` prop
      className={`border-l-4 ${colorClasses[color]} p-6 rounded-lg shadow-lg`}
    >
      {/* Render title only if provided */}
      {title && (
        <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      )}
      {/* Render whatever JSX is passed as children */}
      <div className="text-gray-700">{children}</div>
    </div>
  );
}

// ✅ Container component
// Controls layout of its children: vertical, horizontal, or grid
function Container({ children, layout = "vertical" }) {
  const layoutClasses = {
    vertical: "flex flex-col space-y-4",          // stack items vertically
    horizontal: "flex flex-row flex-wrap gap-4",  // arrange items in a row
    grid: "grid grid-cols-1 md:grid-cols-2 gap-4" // responsive grid layout
  };

  return <div className={layoutClasses[layout]}>{children}</div>;
}

// ✅ Demo component showing how to use children props
function ChildrenProps() {
  return (
    <section className="p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold underline">Children Props:</h2>
      <p className="text-lg mt-3">
        The children prop is a built-in mechanism that lets you pass JSX content
        between the opening and closing tags of a component.
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="my-5 text-xl font-bold">Card component with children</h3>

          {/* Use Container with grid layout to arrange multiple cards */}
          <Container layout="grid">
            
            {/* Card 1: User Profile */}
            <Card title="User Profile:" color="blue">
              <p className="mb-2 text-white">
                <strong>Name:</strong> Aditya Dashrath Potdar
              </p>
              <p className="mb-2 text-white">
                <strong>Email:</strong> adityapotdar7309@gmail.com
              </p>
              <p className="mb-2 text-white">
                <strong>Role:</strong> Full Stack Developer
              </p>
            </Card>

            {/* Card 2: Laptop Specs */}
            <Card title="Laptop Specs:" color="purple">
              <p className="mb-2 text-white">
                <strong>CPU:</strong> Intel Core i5 12th gen hx
              </p>
              <p className="mb-2 text-white">
                <strong>RAM:</strong> 16gb ddr5 4800MHz
              </p>
              <p className="mb-2 text-white">
                <strong>GPU:</strong> Nvidia Geforce RTX 3050 6gb
              </p>
              <p className="mb-2 text-white">
                <strong>SSD:</strong> Micron NVME 512gb SSD
              </p>
            </Card>

          </Container>
        </div>
      </div>
    </section>
  );
}

export default ChildrenProps;