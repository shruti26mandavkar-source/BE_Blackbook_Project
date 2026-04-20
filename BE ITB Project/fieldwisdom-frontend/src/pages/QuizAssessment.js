import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';

const QuizAssessment = () => {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);

  const quizzes = [
    {
      id: 1,
      title: 'Electrical Safety Fundamentals',
      description: 'Test your knowledge of basic electrical safety procedures',
      category: 'Safety',
      difficulty: 'Beginner',
      duration: 15, // minutes
      passingScore: 80,
      questions: [
        {
          question: 'What is the first step when working on live electrical equipment?',
          options: [
            'Wear insulated gloves',
            'Check for voltage with a tester',
            'Isolate and de-energize the circuit',
            'Call a supervisor'
          ],
          correctAnswer: 2,
          explanation: 'Always isolate and de-energize circuits before working on electrical equipment.'
        },
        {
          question: 'Which tool should be used to test for live voltage?',
          options: [
            'Screwdriver',
            'Multimeter set to voltage mode',
            'Wire cutters',
            'Tape measure'
          ],
          correctAnswer: 1,
          explanation: 'A multimeter is the proper tool for testing electrical voltage.'
        },
        {
          question: 'What does PPE stand for in electrical safety?',
          options: [
            'Personal Protection Equipment',
            'Power Protection Equipment',
            'Personal Power Equipment',
            'Primary Protection Equipment'
          ],
          correctAnswer: 0,
          explanation: 'PPE stands for Personal Protective Equipment.'
        },
        {
          question: 'When should you use a grounding cable?',
          options: [
            'When working on computers',
            'When working on energized equipment',
            'When working on de-energized conductive parts',
            'When measuring resistance'
          ],
          correctAnswer: 2,
          explanation: 'Grounding cables are used to safely ground de-energized conductive parts.'
        },
        {
          question: 'What is the minimum approach distance for unqualified personnel near energized equipment?',
          options: [
            '1 foot',
            '3 feet',
            '10 feet',
            'Avoid contact entirely'
          ],
          correctAnswer: 3,
          explanation: 'Unqualified personnel should avoid contact with energized equipment entirely.'
        }
      ]
    },
    {
      id: 2,
      title: 'Mechanical Troubleshooting',
      description: 'Assess your mechanical fault diagnosis skills',
      category: 'Mechanical',
      difficulty: 'Intermediate',
      duration: 20,
      passingScore: 75,
      questions: [
        {
          question: 'What is the most common cause of motor overheating?',
          options: [
            'Low voltage',
            'Overloading',
            'High ambient temperature',
            'Bearing failure'
          ],
          correctAnswer: 1,
          explanation: 'Overloading is the most common cause of motor overheating.'
        },
        {
          question: 'Which symptom indicates bearing failure in a motor?',
          options: [
            'High current draw',
            'Excessive vibration',
            'Overheating',
            'All of the above'
          ],
          correctAnswer: 1,
          explanation: 'Excessive vibration is a primary indicator of bearing failure.'
        },
        {
          question: 'What should you check first when a pump fails to start?',
          options: [
            'Motor windings',
            'Power supply',
            'Pump impeller',
            'Discharge valve'
          ],
          correctAnswer: 1,
          explanation: 'Always check the power supply first when equipment fails to start.'
        }
      ]
    },
    {
      id: 3,
      title: 'HVAC Systems Certification',
      description: 'Comprehensive HVAC systems knowledge assessment',
      category: 'HVAC',
      difficulty: 'Advanced',
      duration: 30,
      passingScore: 85,
      questions: [
        {
          question: 'What is the primary function of the expansion valve in an HVAC system?',
          options: [
            'Compress refrigerant',
            'Control refrigerant flow',
            'Condense refrigerant',
            'Filter refrigerant'
          ],
          correctAnswer: 1,
          explanation: 'The expansion valve controls the flow of refrigerant into the evaporator.'
        },
        {
          question: 'Which component is responsible for removing heat from the refrigerant?',
          options: [
            'Compressor',
            'Condenser',
            'Evaporator',
            'Expansion valve'
          ],
          correctAnswer: 1,
          explanation: 'The condenser removes heat from the refrigerant, converting it from gas to liquid.'
        }
      ]
    }
  ];

  useEffect(() => {
    let timer;
    if (quizStarted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [quizStarted, timeLeft]);

  const startQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setTimeLeft(quiz.duration * 60); // Convert minutes to seconds
    setQuizStarted(true);
  };

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < selectedQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = () => {
    setShowResults(true);
    setQuizStarted(false);
  };

  const calculateScore = () => {
    if (!selectedQuiz) return 0;
    const correct = Object.entries(answers).reduce((acc, [questionIndex, answer]) => {
      return acc + (answer === selectedQuiz.questions[questionIndex].correctAnswer ? 1 : 0);
    }, 0);
    return Math.round((correct / selectedQuiz.questions.length) * 100);
  };

  const resetQuiz = () => {
    setSelectedQuiz(null);
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setTimeLeft(0);
    setQuizStarted(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults) {
    const score = calculateScore();
    const passed = score >= selectedQuiz.passingScore;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Quiz Results</h1>
          <Button onClick={resetQuiz} variant="outline">Take Another Quiz</Button>
        </div>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">{selectedQuiz.title} - Results</h2>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className={`text-6xl font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>
                {score}%
              </div>
              <div className={`text-xl ${passed ? 'text-green-600' : 'text-red-600'}`}>
                {passed ? 'PASSED' : 'FAILED'}
              </div>
              <p className="text-gray-600">
                Passing score: {selectedQuiz.passingScore}%
              </p>
              <p className="text-gray-600">
                Correct answers: {Object.entries(answers).reduce((acc, [questionIndex, answer]) => {
                  return acc + (answer === selectedQuiz.questions[questionIndex].correctAnswer ? 1 : 0);
                }, 0)} / {selectedQuiz.questions.length}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Review Answers</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {selectedQuiz.questions.map((question, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <h4 className="font-medium mb-2">{question.question}</h4>
                  <div className="space-y-2">
                    {question.options.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className={`p-2 rounded ${
                          optionIndex === question.correctAnswer
                            ? 'bg-green-100 text-green-800'
                            : answers[index] === optionIndex && optionIndex !== question.correctAnswer
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-50'
                        }`}
                      >
                        {String.fromCharCode(65 + optionIndex)}. {option}
                        {optionIndex === question.correctAnswer && (
                          <span className="ml-2 text-green-600">✓ Correct</span>
                        )}
                        {answers[index] === optionIndex && optionIndex !== question.correctAnswer && (
                          <span className="ml-2 text-red-600">✗ Your answer</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{question.explanation}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (selectedQuiz) {
    const question = selectedQuiz.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / selectedQuiz.questions.length) * 100;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{selectedQuiz.title}</h1>
            <p className="text-gray-600">
              Question {currentQuestion + 1} of {selectedQuiz.questions.length}
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Time Remaining</div>
            <div className={`text-lg font-mono ${timeLeft < 300 ? 'text-red-600' : 'text-gray-900'}`}>
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <Card>
          <CardContent className="p-4">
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
          </CardContent>
        </Card>

        {/* Question */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-medium mb-6">{question.question}</h3>

            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(currentQuestion, index)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors ${
                    answers[currentQuestion] === index
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="mr-3 font-medium">{String.fromCharCode(65 + index)}.</span>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            variant="outline"
          >
            Previous
          </Button>

          {currentQuestion === selectedQuiz.questions.length - 1 ? (
            <Button
              onClick={handleSubmitQuiz}
              disabled={answers[currentQuestion] === undefined}
              className="bg-green-600 hover:bg-green-700"
            >
              Submit Quiz
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              disabled={answers[currentQuestion] === undefined}
            >
              Next
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Quiz & Assessment</h1>
        <p className="text-gray-600">Test your knowledge and earn certifications</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quiz) => (
          <Card key={quiz.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold text-gray-900">{quiz.title}</h3>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    quiz.difficulty === 'Beginner'
                      ? 'bg-green-100 text-green-800'
                      : quiz.difficulty === 'Intermediate'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {quiz.difficulty}
                </span>
              </div>
              <p className="text-sm text-gray-600">{quiz.description}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium">{quiz.category}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{quiz.duration} min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Questions:</span>
                  <span className="font-medium">{quiz.questions.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Passing Score:</span>
                  <span className="font-medium">{quiz.passingScore}%</span>
                </div>
              </div>

              <Button
                onClick={() => startQuiz(quiz)}
                className="w-full mt-4"
              >
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Results */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Recent Assessment Results</h3>
        </CardHeader>
        <CardContent>
          <div className="text-center text-gray-500 py-8">
            <p>No recent assessments completed</p>
            <p className="text-sm">Complete a quiz to see your results here</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuizAssessment;
