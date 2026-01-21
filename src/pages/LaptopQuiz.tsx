import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, MessageCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { laptops, quizQuestions, formatPrice } from '@/data/products';
import { getQuizResultWhatsAppLink } from '@/config/business';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import type { Laptop } from '@/data/products';

const LaptopQuiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState<Laptop[]>([]);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      calculateRecommendations();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
    setRecommendations([]);
  };

  const calculateRecommendations = () => {
    let filtered = [...laptops];

    // Filter by usage/category
    if (answers.usage && answers.usage !== 'mixed') {
      filtered = filtered.filter(l => l.category === answers.usage);
    }

    // Filter by budget
    if (answers.budget) {
      switch (answers.budget) {
        case 'low':
          filtered = filtered.filter(l => l.price < 400000);
          break;
        case 'mid':
          filtered = filtered.filter(l => l.price >= 400000 && l.price < 700000);
          break;
        case 'high':
          filtered = filtered.filter(l => l.price >= 700000 && l.price < 1000000);
          break;
        case 'premium':
          filtered = filtered.filter(l => l.price >= 1000000);
          break;
      }
    }

    // Filter by condition preference
    if (answers.condition === 'new') {
      filtered = filtered.filter(l => l.condition === 'New');
    } else if (answers.condition === 'refurbished') {
      filtered = filtered.filter(l => l.condition === 'New' || l.condition === 'Refurbished');
    }

    // Filter by brand preference
    if (answers.brand === 'desktop') {
      filtered = filtered.filter(l => l.brand === 'Desktop');
    } else if (answers.brand === 'windows') {
      filtered = filtered.filter(l => l.brand !== 'Desktop');
    }

    // Sort by value (discount percentage and stock)
    filtered.sort((a, b) => {
      const discountA = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
      const discountB = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
      return discountB - discountA;
    });

    // If no matches, show top picks from all laptops
    if (filtered.length === 0) {
      filtered = laptops.slice(0, 3);
    }

    setRecommendations(filtered.slice(0, 3));
    setShowResults(true);
  };

  const currentQuestion = quizQuestions[currentStep];
  const progress = ((currentStep + 1) / quizQuestions.length) * 100;

  if (showResults) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Results Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-success/10 text-success font-semibold text-sm px-4 py-2 rounded-full mb-4">
                  <Sparkles className="w-4 h-4" />
                  Your Perfect Matches
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  We Found {recommendations.length} Items For You!
                </h1>
                <p className="text-lg text-muted-foreground">
                  Based on your preferences, here are our top recommendations.
                </p>
              </div>

              {/* Recommendations */}
              <div className="space-y-6 mb-12">
                {recommendations.map((laptop, index) => (
                  <div
                    key={laptop.id}
                    className="bg-card rounded-2xl shadow-card overflow-hidden border border-border/50 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="md:flex">
                      <div className="md:w-1/3">
                        <img
                          src={laptop.image}
                          alt={laptop.name}
                          className="w-full h-48 md:h-full object-cover"
                        />
                      </div>
                      <div className="md:w-2/3 p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                              #{index + 1} Match • {laptop.brand}
                            </span>
                            <h3 className="text-xl font-bold text-card-foreground mt-1">
                              {laptop.name}
                            </h3>
                          </div>
                          <span className="bg-accent/10 text-accent text-xs font-semibold px-3 py-1 rounded-full">
                            {laptop.condition}
                          </span>
                        </div>

                        <p className="text-muted-foreground text-sm mb-4">
                          {laptop.description}
                        </p>

                        <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                          <div className="text-muted-foreground">
                            <span className="font-medium text-card-foreground">Processor:</span> {laptop.processor}
                          </div>
                          <div className="text-muted-foreground">
                            <span className="font-medium text-card-foreground">RAM:</span> {laptop.ram}
                          </div>
                          <div className="text-muted-foreground">
                            <span className="font-medium text-card-foreground">Storage:</span> {laptop.storage}
                          </div>
                          <div className="text-muted-foreground">
                            <span className="font-medium text-card-foreground">Display:</span> {laptop.screenSize}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            {laptop.originalPrice && (
                              <p className="text-sm text-muted-foreground line-through">
                                {formatPrice(laptop.originalPrice)}
                              </p>
                            )}
                            <p className="text-2xl font-bold text-accent">
                              {formatPrice(laptop.price)}
                            </p>
                          </div>
                          <Link to={`/product/${laptop.id}`}>
                            <Button variant="default">
                              View Details
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={getQuizResultWhatsAppLink(recommendations.map(r => r.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="whatsapp" size="xl" className="w-full sm:w-auto">
                    <MessageCircle className="w-5 h-5" />
                    Discuss on WhatsApp
                  </Button>
                </a>
                <Button variant="outline" size="xl" onClick={handleRestart}>
                  <RotateCcw className="w-5 h-5" />
                  Retake Quiz
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Footer />
        <WhatsAppButton />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Back Link */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to store
            </Link>

            {/* Quiz Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-accent/10 text-accent font-semibold text-sm px-4 py-2 rounded-full mb-4">
                <Sparkles className="w-4 h-4" />
                Laptop Quiz
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Find Your Perfect Laptop
              </h1>
              <p className="text-muted-foreground">
                Answer a few questions and we will recommend the best laptops for you.
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Question {currentStep + 1} of {quizQuestions.length}</span>
                <span>{Math.round(progress)}% complete</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-card rounded-2xl shadow-card p-8 border border-border/50 animate-fade-in">
              <h2 className="text-xl font-bold text-card-foreground mb-6">
                {currentQuestion.question}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(currentQuestion.id, option.value)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                      answers[currentQuestion.id] === option.value
                        ? 'border-accent bg-accent/10'
                        : 'border-border hover:border-accent/50 hover:bg-muted/50'
                    }`}
                  >
                    <span className="text-2xl">{option.icon}</span>
                    <span className="font-medium text-card-foreground">{option.label}</span>
                  </button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 0}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  variant="default"
                  onClick={handleNext}
                  disabled={!answers[currentQuestion.id]}
                >
                  {currentStep === quizQuestions.length - 1 ? 'See Results' : 'Next'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default LaptopQuiz;
