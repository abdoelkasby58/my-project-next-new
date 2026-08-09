import Navbar from "@/components/NavBar";

function Game() {
  return (
    <section className="bg-teal-950 h-screen">
      <Navbar />
      <ul
        style={{
          width: "100%",
          marginTop: "20px",
          fontSize: "100px",
          backgroundColor: "black",
          color: "pink",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <li>Abdo Elkasbyyyy</li>
        <li>Akhooouk Elkasbyyy</li>
        <li>Abooo Zakyyy</li>
      </ul>
    </section>
  );
}
export default Game;
