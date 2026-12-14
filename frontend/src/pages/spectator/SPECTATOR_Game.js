import { useNavigate, useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { GiBasketballBall, GiSoccerBall, GiTennisRacket, GiChessKnight, GiTennisBall } from "react-icons/gi";
import { MdSportsVolleyball, MdSportsKabaddi } from "react-icons/md";
import { BiSolidBaseball, BiBaseball } from "react-icons/bi";
import { FaCircleQuestion } from "react-icons/fa6";
import '../../styles/ADMIN_SpecificEvents.css';
import '../../styles/ADMIN_Games.css';
import { API_URL } from "../../config";
const spartaLogo = "/assets/SPARTA_Logo.svg";

const SpectatorGame = () => {



  const navigate = useNavigate();
  const [gamesByType, setGamesByType] = useState({});

  const { institution, eventName } = useParams();
  const decodedName = decodeURIComponent(eventName);
  const decodedInstitution = decodeURIComponent(institution);

  useEffect(() => { document.title = "SPARTA | " + decodedName + " Games"; }, [decodedName]);

  const [searchQuery, setSearchQuery] = useState("");
  const filteredGames = Object.entries(gamesByType).filter(([combinedType]) =>
    combinedType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const gameIcons = {
    Default: FaCircleQuestion,
    Basketball: GiBasketballBall,
    Volleyball: MdSportsVolleyball,
    Soccer: GiSoccerBall,
    Football: GiSoccerBall,
    Futsal: GiSoccerBall,
    Badminton: GiTennisRacket,
    Baseball: BiSolidBaseball,
    Softball: BiBaseball,
    "Table Tennis": MdSportsKabaddi,
    Tennis: GiTennisBall,
    Chess: GiChessKnight,
  };

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/games?institution=${encodeURIComponent(decodedInstitution)}&eventName=${encodeURIComponent(decodedName)}`
        );
        const data = await response.json();

        const grouped = {};
        data.forEach((game) => {
          const key = `${game.category} ${game.gameType}`;
          if (!grouped[key]) {
            grouped[key] = [];
          }
          grouped[key].push(game);
        });

        setGamesByType(grouped);
      } catch (error) {
        console.error("Error fetching games:", error);
      }
    };

    fetchGames();
  }, [decodedInstitution, decodedName]);


  return (
    <>

      <div className="spectator-header">
        <div className="header-text">
          SPARTA SPECTATOR LIVE VIEWING
        </div>
      </div>

      <div className="logo-div">
        <div className="logo-container">
          <img src={spartaLogo} alt="SPARTA Logo" className="spectator-logo" />
        </div>
      </div>

      <div className="game-header">
        <h2>All Games for {eventName}</h2>
      </div>

      <div className="spectator-game-header-row">
        <input
          type="text"
          className="game-search-bar"
          placeholder="Search for a game..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="spectator-game-main-div">

        {filteredGames.length === 0 ? (
          <div className="no-games-found">
            <FaCircleQuestion size={40} />
            <p style={{ textAlign: "center", width: "100%" }}>No games found.<br />Try another search or check back when games are scheduled.</p>
          </div>
        ) : (
          filteredGames.map(([combinedType, games]) => {
            const gameType = games[0]?.gameType || "Default";
            const icon = gameIcons[gameType] || gameIcons.Default;

            return (
              <div style={{ margin: "1rem" }} key={combinedType}>
                <div style={{ width: "100%", display: "flex", justifyContent: "flex-end" }}>

                </div>

                <div className="game-button-container" key={combinedType}>

                  <button
                    className="game-button"
                    onClick={() =>
                      navigate(
                        `/spectator/${encodeURIComponent(decodedInstitution)}/${encodeURIComponent(decodedName)}/game/${games[0]._id}`
                      )
                    }
                    style={{ display: "flex", alignItems: "center", gap: "8px" }}
                  >
                    {icon && React.createElement(icon, { size: 50 })}
                    {combinedType}
                  </button>

                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
};

export default SpectatorGame;
