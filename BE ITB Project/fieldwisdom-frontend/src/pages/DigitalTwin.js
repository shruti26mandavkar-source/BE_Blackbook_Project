import React, { useState } from 'react';

const DigitalTwin = () => {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);

  const scenarios = [
    {
      id: 1,
      title: 'Transformer Overheating',
      description: 'Diagnose and resolve transformer overheating issues',
      difficulty: 'Intermediate',
      duration: '15 min',
      steps: [
        {
          question: 'What is the first safety step when dealing with an overheating transformer?',
          options: [
            'Check oil levels immediately',
            'Isolate and de-energize the transformer',
            'Measure temperature with thermal gun',
            'Check cooling fans operation',
          ],
          correctAnswer: 1,
          explanation: 'Always ensure safety first by isolating and de-energizing the equipment before any inspection.',
        },
        {
          question: 'Which component failure most commonly causes overheating in oil-filled transformers?',
          options: ['Primary winding insulation', 'Cooling fan motors', 'Bushings', 'Tap changer contacts'],
          correctAnswer: 1,
          explanation: 'Cooling system failures (fans, pumps) are the most common cause of transformer overheating.',
        },
        {
          question: 'What should you check after confirming cooling system operation?',
          options: ['Load current and capacity', 'Transformer age', 'Paint condition', 'Foundation bolts'],
          correctAnswer: 0,
          explanation:
            'Overloading is a common cause - check if the transformer is operating within its rated capacity.',
        },
      ],
    },
    {
      id: 2,
      title: 'Circuit Breaker Failure',
      description: 'Troubleshoot circuit breaker tripping issues',
      difficulty: 'Advanced',
      duration: '20 min',
      steps: [
        {
          question: 'What is the first diagnostic step for a frequently tripping circuit breaker?',
          options: [
            'Replace the circuit breaker',
            'Check load current measurements',
            'Inspect wiring connections',
            'Test insulation resistance',
          ],
          correctAnswer: 1,
          explanation: 'Always start by measuring the actual load current to determine if overload is the cause.',
        },
      ],
    },
    {
      id: 3,
      title: 'Motor Vibration Analysis',
      description: 'Identify and resolve motor vibration problems',
      difficulty: 'Beginner',
      duration: '10 min',
      steps: [
        {
          question: 'What is the most common cause of motor vibration?',
          options: ['Voltage fluctuation', 'Misalignment', 'Bearing wear', 'Rotor imbalance'],
          correctAnswer: 3,
          explanation: 'Rotor imbalance accounts for over 50% of all motor vibration issues.',
        },
      ],
    },
  ];

  const startScenario = (scenario) => {
    setSelectedScenario(scenario);
    setCurrentStep(0);
    setUserAnswer('');
    setScore(0);
  };

  const handleAnswer = (answerIndex) => {
    setUserAnswer(answerIndex);
    const isCorrect = answerIndex === selectedScenario.steps[currentStep].correctAnswer;

    if (isCorrect) {
      setScore(score + 1);
    }

    // Move to next step or complete
    setTimeout(() => {
      if (currentStep < selectedScenario.steps.length - 1) {
        setCurrentStep(currentStep + 1);
        setUserAnswer('');
      } else {
        // Scenario completed
        const finalScore = Math.round(((score + (isCorrect ? 1 : 0)) / selectedScenario.steps.length) * 100);
        alert(`Scenario completed! Your score: ${finalScore}%`);
        setSelectedScenario(null);
      }
    }, 2000);
  };

  const resetSimulator = () => {
    setSelectedScenario(null);
    setCurrentStep(0);
    setUserAnswer('');
    setScore(0);
  };

  if (!selectedScenario) {
    return (
      <div
        className="space-y-6 bg-white bg-opacity-40 backdrop-blur-md p-6 rounded-lg"
        style={{
          backgroundImage:
            'url(https://www.workyard.com/wp-content/uploads/2024/05/time-clock-apps-for-small-business-1024x585.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Digital Twin Simulator</h1>
          <p className="text-gray-600">Practice fault scenarios in a virtual environment</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((scenario) => (
            <div key={scenario.id} className="bg-white shadow rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-medium text-gray-900">{scenario.title}</h3>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    scenario.difficulty === 'Beginner'
                      ? 'bg-green-100 text-green-800'
                      : scenario.difficulty === 'Intermediate'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                  }`}
                >
                  {scenario.difficulty}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{scenario.description}</p>
              <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                <span>⏱️ {scenario.duration}</span>
                <span>{scenario.steps.length} steps</span>
              </div>
              <button
                onClick={() => startScenario(scenario)}
                className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
              >
                Start Simulation
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const currentStepData = selectedScenario.steps[currentStep];
  const progress = ((currentStep + 1) / selectedScenario.steps.length) * 100;

  return (
    <div
      className="space-y-6 bg-white bg-opacity-40 backdrop-blur-md p-6 rounded-lg"
      style={{
        backgroundImage:
          'url(https://www.workyard.com/wp-content/uploads/2024/05/time-clock-apps-for-small-business-1024x585.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{selectedScenario.title}</h1>
          <p className="text-gray-600">
            Step {currentStep + 1} of {selectedScenario.steps.length}
          </p>
        </div>
        <button
          onClick={resetSimulator}
          className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Exit Simulation
        </button>
      </div>

      {/* Progress Bar */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">{currentStepData.question}</h3>

          <div className="space-y-3">
            {currentStepData.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={userAnswer !== ''}
                className={`w-full text-left p-4 rounded-md border transition-colors ${
                  userAnswer === ''
                    ? 'border-gray-300 hover:border-blue-500 hover:bg-blue-50'
                    : userAnswer === index
                      ? index === currentStepData.correctAnswer
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-red-500 bg-red-50 text-red-700'
                      : index === currentStepData.correctAnswer
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-300 bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  <span className="mr-3 font-medium">{String.fromCharCode(65 + index)}.</span>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {userAnswer !== '' && (
          <div
            className={`p-4 rounded-md ${
              userAnswer === currentStepData.correctAnswer ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
            }`}
          >
            <div className="font-medium mb-2">
              {userAnswer === currentStepData.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
            </div>
            <div className="text-sm">{currentStepData.explanation}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DigitalTwin;
