import { useState } from "react";
import { Search, Loader2 } from "lucide-react";

export default function InputForm({ onAnalyze, isLoading }) {
  const [techName, setTechName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (techName.trim()) {
      onAnalyze(techName.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Search className="w-6 h-6 text-primary" />
          기술 분석 시작하기
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">분석할 기술명 입력</label>
            <input
              type="text"
              value={techName}
              onChange={(e) => setTechName(e.target.value)}
              placeholder="예: 고체배터리, AI 반도체, 양자컴퓨팅"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !techName.trim()}
            className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                분석 중...
              </>
            ) : (
              "종합 분석 시작"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
