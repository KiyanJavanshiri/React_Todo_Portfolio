import React from "react";
import Container from "./layout/Container";
import Header from "./compositions/Header.tsx";
import TodoContent from "./compositions/TodoContent.tsx";
import Footer from "./compositions/Footer.tsx";
import "./styles.css";

function App() {
  return (
    <>
      <Container>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 py-5">
            <TodoContent />
          </main>
          <Footer />
        </div>
      </Container>
    </>
  );
}

export default App;
