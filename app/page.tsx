'use client';

import React, { useState } from 'react';

const QUESTIONS = [
  "What is your favorite time of day?",
  "Describe how you solve a tough problem.",
  "What qualities do you admire most in yourself?",
  "Which color best represents your mood?",
  "How do you support your friends?",
  "Choose an animal you relate to and why.",
  "When do you feel most powerful?",
  "How do you unwind after a long day?",
  "What's the bravest thing you've done?",
  "Which superpower would you love to have?"
];

export default function Home() {
  const [step, setStep] = useState(0);
  const [input, setInput] = useState('');
  const [answers, setAnswers] = useState<string[]>([]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!input.trim()) return;
    setAnswers(prev => [...prev, input]);
    setInput(''); // clear input for the next question
    setStep(prev => prev + 1);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-pink-100 to-yellow-100 px-2">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full flex flex-col items-center">
        {step < QUESTIONS.length ? (
          <>
            <h1 className="text-2xl font-bold text-indigo-600 mb-4 text-center">Superhero Personality Quiz</h1>
            <span className="mb-2 text-gray-600">{`Question ${step + 1} of ${QUESTIONS.length}`}</span>
            <div className="mb-6 text-base font-medium text-gray-800 text-center">{QUESTIONS[step]}</div>
            <form
              onSubmit={handleSubmit}
              className="w-full flex flex-col items-center gap-4"
            >
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                className="border text-black rounded-md px-4 py-2 w-full focus:outline-none focus:ring focus:border-indigo-400"
                placeholder="Type your answer..."
                required
                autoFocus
              />
              <button
                type="submit"
                className="bg-indigo-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-indigo-700 transition"
              >
                Next
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-3xl font-extrabold text-pink-600 mt-4 mb-3 text-center">You are my superhero!</h2>
            <p className="text-lg text-gray-700 text-center mb-6">Love you 💖</p>
            {/* To show answers at the end, uncomment this block:
            <ul className="mt-6 w-full text-left space-y-2">
              {answers.map((ans, i) => (
                <li key={i} className="text-sm text-gray-500"><span className="font-bold">{i + 1}.</span> {ans}</li>
              ))}
            </ul>
            */}
          </div>
        )}
      </div>
    </main>
  );
}
