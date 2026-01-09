import { useState } from 'react';

import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 2000,
    expectedReturn: 6,
    duration: 10,
  });

  function handleInputChange(inputIdentifier, newValue) {
    setUserInput((prevValue) => {
      return {
        ...prevValue,
        [inputIdentifier]: Number(newValue),
      };
    });
  }

  const durationInputIsValid = userInput.duration > 0;

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChangeInput={handleInputChange} />
      {!durationInputIsValid && (
        <p className='center'>Please enter a duration greater then zero!</p>
      )}
      {durationInputIsValid && <Results userInput={userInput} />}
    </>
  );
}

export default App;
