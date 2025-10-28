import React from "react";
import Container from "./layout/Container";
import Footer from "./compositions/Footer";
import "./styles.css";

function App() {
  return (
    <>
      <div className="flex flex-col">
        <Container>
          <Footer />
        </Container>
      </div>
    </>
  );
}

export default App;
