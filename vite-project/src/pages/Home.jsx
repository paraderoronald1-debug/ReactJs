import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/features");
  };

  return (
    <section className="home">
      <div className="home-content">
        <h1>Welcome to TaskFlow</h1>
        <p>This is a sample React application showcasing various features.</p>
        <button onClick={handleGetStarted} className="get-started-button">
          Get Started
        </button>
      </div>
    </section>
  );
}

export default Home;
