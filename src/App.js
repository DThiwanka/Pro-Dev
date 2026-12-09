import React from "react";
import {Container} from 'react-bootstrap';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeScreen from "./screens/HomeScreen";


import './App.css';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const App = () => {
  return (
    <>
    <Header />
      <main className='py-3'>
        <Container>
          <HomeScreen/>
        </Container>
      </main>
      <Footer />
    </>
  );
}

export default App;
