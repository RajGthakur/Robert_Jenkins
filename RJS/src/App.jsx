import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Approach from './components/Approach/Approach';
import Audience from './components/Audience/Audience';
import RegistrationForm from './components/RegistrationForm/RegistrationForm';
import Footer from './components/Footer/Footer';

/**
 * Root landing page composing semantic landmarks and reusable section components.
 */
function App() {
  return (
    <div id="top">
      <Header />
      <main id="main-content">
        <Hero />
        <Approach />
        <Audience />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
