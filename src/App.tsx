import NeuralBackground from "@/components/ui/flow-field-background";
import QuoteCalculator from "@/components/quote-calculator";

function App() {
    return (
        <div className="relative min-h-screen">
            {/* Animated Background */}
            <div className="fixed inset-0 z-0">
                <NeuralBackground
                    color="#10b981" // Emerald-500
                    trailOpacity={0.08}
                    particleCount={500}
                    speed={0.6}
                />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 min-h-screen flex items-center justify-center py-8">
                <QuoteCalculator />
            </div>
        </div>
    );
}

export default App;
