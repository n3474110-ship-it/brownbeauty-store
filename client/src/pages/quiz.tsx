import { useState } from "react";
import { Link, useLocation } from "wouter";
import { products, Product, QuizAnswers } from "../../../shared/schema";
import { ArrowRight, ArrowLeft, Sparkles, ShoppingCart, Star, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cartContext";

interface QuizStep {
  id: keyof QuizAnswers;
  question: string;
  options: { label: string; value: string; description: string }[];
}

const quizSteps: QuizStep[] = [
  {
    id: "hairType",
    question: "What's your hair type?",
    options: [
      { label: "Straight", value: "All Types", description: "Smooth from root to tip" },
      { label: "Wavy", value: "Curly/Wavy", description: "Slight bends and curves" },
      { label: "Curly", value: "Curly", description: "Defined curls and coils" },
      { label: "Oily", value: "Oily/Dandruff", description: "Gets greasy quickly" },
      { label: "Dry/Damaged", value: "Damaged", description: "Brittle, lacks moisture" },
      { label: "Thinning", value: "Thinning", description: "Fine or sparse hair" },
    ],
  },
  {
    id: "concern",
    question: "What's your main hair concern?",
    options: [
      { label: "Hair Fall", value: "Hair Fall", description: "Excessive hair loss" },
      { label: "Dandruff", value: "Dandruff", description: "Flaky, itchy scalp" },
      { label: "Frizz", value: "Frizz", description: "Unruly, flyaway hair" },
      { label: "Damage Repair", value: "Damage Repair", description: "Split ends, breakage" },
      { label: "Hair Growth", value: "Hair Growth", description: "Want longer, thicker hair" },
      { label: "Curl Definition", value: "Curl Definition", description: "Enhance natural curls" },
    ],
  },
  {
    id: "texture",
    question: "How would you describe your hair texture?",
    options: [
      { label: "Fine", value: "fine", description: "Thin strands, lacks volume" },
      { label: "Medium", value: "medium", description: "Average thickness" },
      { label: "Thick/Coarse", value: "thick", description: "Dense, heavy hair" },
      { label: "Color Treated", value: "colored", description: "Dyed or chemically treated" },
    ],
  },
  {
    id: "routine",
    question: "What's your ideal hair care routine?",
    options: [
      { label: "Quick & Easy", value: "quick", description: "Minimal steps, maximum results" },
      { label: "Complete Ritual", value: "complete", description: "Full routine with treatments" },
      { label: "Budget Friendly", value: "budget", description: "Effective yet affordable" },
      { label: "Premium Care", value: "premium", description: "Luxury ayurvedic products" },
    ],
  },
];

export default function Quiz() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [showResults, setShowResults] = useState(false);
  const [addingId, setAddingId] = useState<string | null>(null);
  const { addToCart } = useCart();

  const handleAnswer = (value: string) => {
    const stepId = quizSteps[currentStep].id;
    setAnswers((prev) => ({ ...prev, [stepId]: value }));
    
    if (currentStep < quizSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    setAddingId(product.id);
    addToCart(product);
    setTimeout(() => setAddingId(null), 1000);
  };

  const getRecommendedProducts = (): Product[] => {
    let recommended = [...products];
    
    if (answers.hairType) {
      const hairTypeMatches = recommended.filter(p => 
        p.hairType.toLowerCase().includes(answers.hairType!.toLowerCase()) ||
        p.hairType === "All Types"
      );
      if (hairTypeMatches.length > 0) recommended = hairTypeMatches;
    }
    
    if (answers.concern) {
      const concernMatches = recommended.filter(p => 
        p.concern.toLowerCase().includes(answers.concern!.toLowerCase())
      );
      if (concernMatches.length > 0) recommended = concernMatches;
    }
    
    if (answers.routine === "budget") {
      recommended = recommended.filter(p => p.price < 500);
    } else if (answers.routine === "premium") {
      recommended = recommended.filter(p => p.price >= 500);
    }

    recommended.sort((a, b) => b.rating - a.rating);
    
    return recommended.slice(0, 6);
  };

  const progress = ((currentStep + 1) / quizSteps.length) * 100;

  if (showResults) {
    const recommendedProducts = getRecommendedProducts();
    
    return (
      <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#D4A373]/20 text-[#4A3B32] px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-5 h-5 text-[#D4A373]" />
              <span className="font-medium">Your Personalized Results</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-[#4A3B32] mb-4">
              Your Perfect Hair Care Routine
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Based on your {answers.hairType} hair with {answers.concern} concerns, 
              we've curated these products just for you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {recommendedProducts.map((product) => (
              <div 
                key={product.id} 
                className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
                data-testid={`card-recommended-${product.id}`}
              >
                <Link href={`/product/${product.id}`}>
                  <div className="relative aspect-square bg-gray-100 overflow-hidden cursor-pointer">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    {product.isBestseller && (
                      <span className="absolute top-2 left-2 bg-[#D4A373] text-white text-[10px] uppercase font-bold px-2 py-1 tracking-wider">
                        Best Seller
                      </span>
                    )}
                    <div className="absolute top-2 right-2 bg-[#4A3B32] text-white text-[10px] uppercase font-bold px-2 py-1 tracking-wider">
                      Recommended
                    </div>
                  </div>
                </Link>
                <div className="p-5">
                  <div className="text-xs text-[#D4A373] font-bold uppercase tracking-wider mb-1">
                    {product.category}
                  </div>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-serif text-lg text-[#4A3B32] font-bold leading-tight mb-2 cursor-pointer hover:text-[#D4A373] transition">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
                      <span className="text-sm text-gray-500 font-medium">{product.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-gray-900" data-testid={`text-price-${product.id}`}>
                      ₹{product.price.toLocaleString()}
                    </span>
                  </div>
                  <Button
                    onClick={(e) => handleAddToCart(e, product)}
                    className={`w-full mt-4 transition-all ${
                      addingId === product.id
                        ? "bg-[#D4A373] text-white"
                        : "bg-[#4A3B32] text-white hover:bg-[#3E3129]"
                    }`}
                    data-testid={`button-add-cart-${product.id}`}
                  >
                    {addingId === product.id ? (
                      <>Added <Check className="ml-2 w-4 h-4" /></>
                    ) : (
                      <><ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart</>
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="outline"
              onClick={handleRestart}
              className="border-[#4A3B32] text-[#4A3B32] hover:bg-[#4A3B32] hover:text-white"
              data-testid="button-retake-quiz"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Retake Quiz
            </Button>
            <Button
              onClick={() => setLocation('/shop')}
              className="bg-[#4A3B32] text-white hover:bg-[#3E3129]"
              data-testid="button-view-all"
            >
              View All Products <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = quizSteps[currentStep];

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#D4A373]/20 text-[#4A3B32] px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-[#D4A373]" />
            <span className="font-medium">Hair Quiz</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif text-[#4A3B32] mb-2">
            Find Your Perfect Products
          </h1>
          <p className="text-gray-600">Answer a few questions to get personalized recommendations</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Step {currentStep + 1} of {quizSteps.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#D4A373] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-serif text-[#4A3B32] text-center mb-8" data-testid="text-question">
            {currentQuestion.question}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentQuestion.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className={`p-5 rounded-xl border-2 text-left transition-all duration-200 hover:border-[#D4A373] hover:shadow-md ${
                  answers[currentQuestion.id] === option.value
                    ? "border-[#D4A373] bg-[#D4A373]/10"
                    : "border-gray-200 bg-white"
                }`}
                data-testid={`button-option-${option.value.toLowerCase().replace(/[\/\s]/g, '-')}`}
              >
                <span className="block font-semibold text-[#4A3B32] mb-1">{option.label}</span>
                <span className="block text-sm text-gray-500">{option.description}</span>
              </button>
            ))}
          </div>

          {currentStep > 0 && (
            <div className="mt-8 flex justify-center">
              <Button
                variant="ghost"
                onClick={handleBack}
                className="text-gray-500 hover:text-[#4A3B32]"
                data-testid="button-back"
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Your answers help us recommend the best products for your unique hair needs
          </p>
        </div>
      </div>
    </div>
  );
}
