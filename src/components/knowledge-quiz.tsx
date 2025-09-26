
'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BrainCircuit, Check, X, Award, Repeat } from 'lucide-react';
import { cn } from '@/lib/utils';

const allQuestions = [
  {
    question: 'What is the capital of France?',
    options: ['Berlin', 'Madrid', 'Paris', 'Rome'],
    answer: 'Paris',
  },
  {
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    answer: 'Mars',
  },
  {
    question: 'Who wrote "To Kill a Mockingbird"?',
    options: ['Harper Lee', 'Mark Twain', 'J.K. Rowling', 'F. Scott Fitzgerald'],
    answer: 'Harper Lee',
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Great White Shark"],
    answer: "Blue Whale",
  },
  {
    question: "Which element has the chemical symbol 'O'?",
    options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
    answer: "Oxygen",
  },
  {
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondrion", "Chloroplast"],
    answer: "Mitochondrion",
  },
  {
    question: "Which country is home to the kangaroo?",
    options: ["South Africa", "India", "Australia", "Mexico"],
    answer: "Australia",
  },
  {
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    answer: "Diamond",
  },
  {
    question: "In which year did the Titanic sink?",
    options: ["1905", "1912", "1918", "1923"],
    answer: "1912",
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
    answer: "Leonardo da Vinci",
  },
];

const QUIZ_STORAGE_KEY = 'answeredQuizQuestions';
const QUIZ_LENGTH = 10;

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const getNewQuestions = (): typeof allQuestions => {
  try {
    const answeredQuestionsStr = localStorage.getItem(QUIZ_STORAGE_KEY);
    const answeredQuestions: string[] = answeredQuestionsStr ? JSON.parse(answeredQuestionsStr) : [];

    const unseenQuestions = allQuestions.filter(q => !answeredQuestions.includes(q.question));

    if (unseenQuestions.length < QUIZ_LENGTH) {
      localStorage.removeItem(QUIZ_STORAGE_KEY);
      return shuffleArray(allQuestions).slice(0, QUIZ_LENGTH);
    }

    return shuffleArray(unseenQuestions).slice(0, QUIZ_LENGTH);
  } catch (error) {
    console.error("Failed to process quiz questions from localStorage", error);
    return shuffleArray(allQuestions).slice(0, QUIZ_LENGTH);
  }
};


export function KnowledgeQuiz() {
  const [questions, setQuestions] = useState<typeof allQuestions>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answerStatus, setAnswerStatus] = useState<'correct' | 'incorrect' | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setQuestions(getNewQuestions());
  }, []);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [currentQuestionIndex, questions]);
  const progress = useMemo(() => ((currentQuestionIndex + 1) / questions.length) * 100, [currentQuestionIndex, questions.length]);

  const handleAnswerSelect = (answer: string) => {
    if (answerStatus) return; 

    setSelectedAnswer(answer);
    if (answer === currentQuestion.answer) {
      setScore(score + 1);
      setAnswerStatus('correct');
    } else {
      setAnswerStatus('incorrect');
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setAnswerStatus(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      try {
        const answeredQuestionsStr = localStorage.getItem(QUIZ_STORAGE_KEY);
        const answeredQuestions: string[] = answeredQuestionsStr ? JSON.parse(answeredQuestionsStr) : [];
        const newAnswered = questions.map(q => q.question);
        const allAnswered = [...new Set([...answeredQuestions, ...newAnswered])];
        localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(allAnswered));
      } catch(error) {
        console.error("Failed to save answered questions to localStorage", error);
      }
      setIsFinished(true);
    }
  };
  
  const handleRestart = () => {
    setQuestions(getNewQuestions());
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setAnswerStatus(null);
    setIsFinished(false);
  }

  if (!isClient || questions.length === 0) {
    return null; 
  }
  
  if (isFinished) {
    return (
        <Card className="animate-in fade-in-50">
            <CardHeader>
                <CardTitle className="font-headline text-3xl flex items-center gap-3"><Award />Quiz Complete!</CardTitle>
                <CardDescription>Congratulations on finishing the quiz. Here are your results.</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
                <p className="text-lg">Your final score is:</p>
                <p className="text-5xl font-bold text-primary">{score} / {questions.length}</p>
                <div className="w-full bg-muted rounded-full h-4 my-4">
                    <div className="bg-primary h-4 rounded-full" style={{ width: `${(score/questions.length)*100}%` }}></div>
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleRestart} className="w-full">
                    <Repeat className="mr-2"/>
                    Play Again
                </Button>
            </CardFooter>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-3">
          <BrainCircuit />
          Knowledge Quiz
        </CardTitle>
        <CardDescription>
          Test your general knowledge and see how you score!
        </CardDescription>
        <Progress value={progress} className="mt-4 h-2"/>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <p className="text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
          <h3 className="text-xl font-semibold">{currentQuestion.question}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = currentQuestion.answer === option;
            return (
              <Button
                key={option}
                variant="outline"
                className={cn(
                    "h-auto justify-start p-4 text-left whitespace-normal",
                    answerStatus && isSelected && answerStatus === 'incorrect' && 'bg-destructive/20 border-destructive text-destructive-foreground',
                    answerStatus && isCorrect && 'bg-primary/20 border-primary',
                )}
                onClick={() => handleAnswerSelect(option)}
                disabled={!!answerStatus}
              >
                <div className="flex items-center gap-4 w-full">
                    <div className={cn(
                        "h-6 w-6 rounded-full border flex items-center justify-center shrink-0",
                        isSelected ? "border-primary" : "border-muted-foreground",
                    )}>
                        {answerStatus && isSelected && answerStatus === 'correct' && <Check className="text-primary"/>}
                        {answerStatus && isSelected && answerStatus === 'incorrect' && <X className="text-destructive"/>}
                    </div>
                    <span className="flex-1">{option}</span>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
      <CardFooter>
        {answerStatus && (
            <Button onClick={handleNext} className="w-full animate-in fade-in-0 slide-in-from-bottom-5">
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
