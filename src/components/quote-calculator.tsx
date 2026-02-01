import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Sparkles, Gem, Droplets, Calculator, RotateCcw } from "lucide-react";

// Epoxy types
const EPOXY_TYPES = [
    { id: "flake", name: "Flake Epoxy", icon: Sparkles },
    { id: "quartz", name: "Quartz Epoxy", icon: Gem },
    { id: "normal", name: "Solid Epoxy", icon: Droplets },
];

const PRICE_PER_SQFT = 5.50;

export default function QuoteCalculator() {
    const [selectedType, setSelectedType] = useState("flake");
    const [sqft, setSqft] = useState("");
    const [result, setResult] = useState<{ name: string; sqft: number; total: number } | null>(null);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        const sqftNum = parseFloat(sqft);
        if (!sqftNum || sqftNum <= 0) return;

        const epoxyType = EPOXY_TYPES.find(t => t.id === selectedType)!;
        setResult({
            name: epoxyType.name,
            sqft: sqftNum,
            total: sqftNum * PRICE_PER_SQFT,
        });
    };

    const handleReset = () => {
        setResult(null);
        setSqft("");
    };

    return (
        <div className="w-full max-w-xl mx-auto p-6">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-2">
                    <span className="text-4xl">🐊</span>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                        Alligator Epoxy
                    </h1>
                </div>
                <p className="text-slate-400">Premium Epoxy Flooring</p>
            </div>

            {/* Card */}
            <div className="bg-slate-900/80 backdrop-blur border border-slate-700 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white text-center mb-6">Get Your Quote</h2>

                <form onSubmit={handleCalculate} className="space-y-6">
                    {/* Epoxy Type */}
                    <div>
                        <label className="block text-sm text-slate-400 mb-3">Epoxy Type</label>
                        <div className="grid grid-cols-3 gap-3">
                            {EPOXY_TYPES.map((type) => {
                                const Icon = type.icon;
                                return (
                                    <button
                                        key={type.id}
                                        type="button"
                                        onClick={() => setSelectedType(type.id)}
                                        className={cn(
                                            "p-4 rounded-xl border-2 transition-all",
                                            selectedType === type.id
                                                ? "border-emerald-500 bg-emerald-500/10"
                                                : "border-slate-700 hover:border-slate-600"
                                        )}
                                    >
                                        <Icon className={cn(
                                            "w-6 h-6 mx-auto mb-2",
                                            selectedType === type.id ? "text-emerald-400" : "text-slate-400"
                                        )} />
                                        <span className="text-sm text-white font-medium">{type.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Square Feet */}
                    <div>
                        <label className="block text-sm text-slate-400 mb-3">Square Feet</label>
                        <div className="relative">
                            <input
                                type="number"
                                value={sqft}
                                onChange={(e) => setSqft(e.target.value)}
                                placeholder="Enter sq ft"
                                min="0"
                                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
                                @ $5.50/sq ft
                            </span>
                        </div>
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        disabled={!sqft || parseFloat(sqft) <= 0}
                        className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 text-white disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        <Calculator className="w-5 h-5" />
                        Calculate
                    </button>
                </form>

                {/* Result */}
                {result && (
                    <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                        <div className="flex justify-between mb-2">
                            <span className="text-slate-400">Type</span>
                            <span className="text-white">{result.name}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-slate-400">Area</span>
                            <span className="text-white">{result.sqft.toLocaleString()} sq ft</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-slate-700">
                            <span className="text-white font-semibold">Total</span>
                            <span className="text-2xl font-bold text-emerald-400">
                                ${result.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                        <button
                            onClick={handleReset}
                            className="w-full mt-4 py-2 border border-emerald-500 text-emerald-400 rounded-lg hover:bg-emerald-500 hover:text-white transition flex items-center justify-center gap-2"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Reset
                        </button>
                    </div>
                )}
            </div>

            <p className="text-center text-slate-500 text-sm mt-6">© 2026 Alligator Epoxy</p>
        </div>
    );
}
