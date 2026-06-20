import { useState } from 'react';

export default function BmiCalculator() {
  const [height, setHeight] = useState<number>(170); // in cm
  const [weight, setWeight] = useState<number>(70);  // in kg
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(25);
  const [result, setResult] = useState<{ bmi: number; category: string; suggestion: string; color: string } | null>(null);

  const calculateBmi = () => {
    const heightInMeters = height / 100;
    const bmiValue = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
    
    let category = '';
    let suggestion = '';
    let color = '';

    if (bmiValue < 18.5) {
      category = 'Underweight';
      suggestion = 'Focus on a structured clean caloric surplus and progressive heavy resistance weight training. Try Vikram\'s bulk plan with high complex carbohydrates and dairy isolates.';
      color = 'text-blue-400 border-blue-400/20 bg-blue-500/10';
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      category = 'Healthy Weight';
      suggestion = 'Incredible balance! Maintain your current strength routines. Focus on body recomposition (strength overload) and Pooja\'s functional conditioning sessions to build athletic stamina.';
      color = 'text-green-400 border-green-400/20 bg-green-500/10';
    } else if (bmiValue >= 25 && bmiValue < 30) {
      category = 'Overweight';
      suggestion = 'Aim for calorie deficit. Combine daily strength sessions with moderate-intensity Cardio intervals in our Cardio zone. Pooja\'s 1.6g/kg high-protein food plan is highly recommended.';
      color = 'text-yellow-400 border-yellow-400/20 bg-yellow-500/10';
    } else {
      category = 'Obese';
      suggestion = 'High priority recovery needed. Start with structured fat-burning programs including 45 minutes of low-impact walking on a treadmill daily. Avoid processed sugars and coordinate with Coach Pooja for customized health guidance.';
      color = 'text-red-400 border-red-400/20 bg-red-500/10';
    }

    setResult({ bmi: bmiValue, category, suggestion, color });
  };

  return (
    <div className="bg-stone-900/60 p-6 md:p-8 rounded-2xl border border-stone-800/80 backdrop-blur-md" id="calc-container">
      <h3 className="font-display text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-2 h-6 bg-gold-500 rounded-full"></span>
        Interactive BMI Calculator
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-xs font-mono uppercase text-stone-400 mb-2">Gender Selection</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setGender('male')}
              className={`py-3 px-4 rounded-xl font-medium border text-sm transition-all duration-300 ${
                gender === 'male'
                  ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                  : 'border-stone-800 bg-stone-950/40 text-stone-400 hover:border-stone-700'
              }`}
            >
              ♂ Male
            </button>
            <button
              onClick={() => setGender('female')}
              className={`py-3 px-4 rounded-xl font-medium border text-sm transition-all duration-300 ${
                gender === 'female'
                  ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                  : 'border-stone-800 bg-stone-950/40 text-stone-400 hover:border-stone-700'
              }`}
            >
              ♀ Female
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-stone-400 mb-2">Age: {age} Years</label>
          <input
            type="range"
            min="10"
            max="80"
            value={age}
            onChange={(e) => setAge(parseInt(e.target.value))}
            className="w-full accent-gold-500 h-1 bg-stone-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
            <span>10 Years</span>
            <span>80 Years</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-xs font-mono uppercase text-stone-400 mb-2">Height: {height} cm</label>
          <input
            type="range"
            min="120"
            max="220"
            value={height}
            onChange={(e) => setHeight(parseInt(e.target.value))}
            className="w-full accent-gold-500 h-1 bg-stone-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
            <span>120 cm</span>
            <span>220 cm</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-stone-400 mb-2">Weight: {weight} kg</label>
          <input
            type="range"
            min="30"
            max="150"
            value={weight}
            onChange={(e) => setWeight(parseInt(e.target.value))}
            className="w-full accent-gold-500 h-1 bg-stone-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
            <span>30 kg</span>
            <span>150 kg</span>
          </div>
        </div>
      </div>

      <button
        onClick={calculateBmi}
        className="w-full py-4 rounded-xl bg-gold-gradient text-stone-950 font-bold tracking-wide hover:shadow-[0_4px_20px_rgba(193,143,47,0.3)] transition-all duration-300"
      >
        Calculate Your BMI
      </button>

      {result && (
        <div className={`mt-6 p-5 rounded-xl border transition-all duration-500 ${result.color}`}>
          <div className="flex items-end justify-between mb-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider block opacity-70">Calculated Score</span>
              <span className="font-display text-3xl font-extrabold">{result.bmi}</span>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono uppercase tracking-wider block opacity-70">Category</span>
              <span className="font-display text-lg font-bold uppercase tracking-wider">{result.category}</span>
            </div>
          </div>
          <p className="text-xs text-white opacity-90 leading-relaxed mt-3 border-t border-white/10 pt-3">
            <span className="font-bold">Advice: </span> {result.suggestion}
          </p>
        </div>
      )}
    </div>
  );
}
