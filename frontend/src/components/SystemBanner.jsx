
function SystemBanner() {
  const currentDate = new Date();
  const hour = currentDate.getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 17
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <div className="system-banner">
      <div>
        <h2>{greeting}, Welcome to CareerQuest!</h2>
        <p>
          Your smart career guidance and job opportunity
          management platform.
        </p>
      </div>

      <div className="system-status">
        <span className="status-dot"></span>
        System Online
        <p>{currentDate.toLocaleDateString()}</p>
      </div>
    </div>
  );
}

export default SystemBanner;
