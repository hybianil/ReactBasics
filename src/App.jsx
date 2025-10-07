import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";


function App() {
  return (
    // every react components must have parent tag, if there is no specific parent tag - error occurs to rectify we can use <> </>(empty fragment)
    <>
      <Header />

      <h1>HELLO WORLD</h1>
      <p id="para">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Adipisci hic,
        quas ex vel voluptatem nisi excepturi sint ipsam itaque labore
        consectetur repudiandae non perferendis. Laudantium maxime cum qui vitae
        sunt.
      </p>
      <Footer/>
    </>
  );
}

export default App;
