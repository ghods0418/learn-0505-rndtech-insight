import { useState } from "react";
import { Zap } from "lucide-react";
import InputForm from "./components/InputForm";
import AnalysisResults from "./components/AnalysisResults";
import ReportGenerator from "./components/ReportGenerator";
import { analyzeRnD } from "./services/gptService";
import { generateMarkdownReport, downloadMarkdown } from "./services/reportService";

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [techName, setTechName] = useState("");
  const [error, setError] = useState(null);

  const handleAnalyze = async (name) => {
    setIsLoading(true);
    setError(null);
    setTechName(name);

    try {
      const result = await analyzeRnD(name);
      setAnalysisData(result);
    } catch (err) {
      setError("분석 중 오류가 발생했습니다. API 키를 확인해주세요.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = (data, name) => {
    const markdown = generateMarkdownReport(data, name);
    downloadMarkdown(markdown, name);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap className="w-12 h-12 text-primary" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              R&D TechInsight
            </h1>
          </div>
          <p className="text-xl text-gray-600">AI 기반 R&D 기술 분석 리서치 플랫폼</p>
        </div>

        <InputForm onAnalyze={handleAnalyze} isLoading={isLoading} />

        {error && (
          <div className="max-w-2xl mx-auto mb-8 bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        <AnalysisResults data={analysisData} techName={techName} />
        <ReportGenerator data={analysisData} techName={techName} onDownload={handleDownload} />
      </div>
    </div>
  );
}
