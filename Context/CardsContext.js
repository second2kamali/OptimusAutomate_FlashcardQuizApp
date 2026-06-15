import React, { createContext, useState, useContext } from 'react';

const CardsContext = createContext();

const initialCards = [
  { id: '1', question: 'What is React Native?', answer: 'A framework for building mobile apps using React.' },
  { id: '2', question: 'What is JSX?', answer: 'A syntax extension for JavaScript that looks like HTML.' },
  { id: '3', question: 'What is a Component?', answer: 'A reusable piece of UI in React.' },
  { id: '4', question: 'What is State?', answer: 'A dynamic data storage in React components.' },
  { id: '5', question: 'What is Props?', answer: 'Properties passed from parent to child component.' },
];

export const CardsProvider = ({ children }) => {
  const [cards, setCards] = useState(initialCards);

  const addCard = (question, answer) => {
    const newCard = {
      id: Date.now().toString(),
      question,
      answer,
    };
    setCards([...cards, newCard]);
  };

  const editCard = (id, question, answer) => {
    setCards(cards.map(card =>
      card.id === id ? { ...card, question, answer } : card
    ));
  };

  const deleteCard = (id) => {
    setCards(cards.filter(card => card.id !== id));
  };

  return (
    <CardsContext.Provider value={{ cards, addCard, editCard, deleteCard }}>
      {children}
    </CardsContext.Provider>
  );
};

export const useCards = () => useContext(CardsContext);