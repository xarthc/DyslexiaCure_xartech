import { useParams, useNavigate } from "react-router-dom";
import "../styles/GameScreen.css";
import { games } from "./Games";

function GameScreen() {
  const { id } = useParams();
  const navigate = useNavigate();

  const game = games.find((g) => g.id === parseInt(id));

  if (!game) {
    return (
      <div className="game-screen" data-aos="zoom-in">
        <button className="back-btn" onClick={() => navigate("/games")}>
          ← Back
        </button>
        <p className="game-error">Game not found</p>
      </div>
    );
  }

  return (
    <div className="game-screen">
      <div className="game-topbar">
        <button className="back-btn" onClick={() => navigate("/games")}>
          ← Back
        </button>

        <h1 data-aos="zoom-in">{game.title}</h1>
      </div>

      <div className="game-area" data-aos="zoom-in" data-aos-delay="80">
        <iframe
          src={game.url}
          className="game-iframe"
          frameBorder="0"
          allowFullScreen
          title={game.title}
        ></iframe>
      </div>
    </div>
  );
}

export default GameScreen;