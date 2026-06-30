"use client";

import { useState } from "react";
import api from "@/services/api";

import CandidateCard from "./CandidateCard";
import MatchScoreCard from "./MatchScoreCard";
import SummaryCard from "./SummaryCard";
import SkillsCard from "./SkillsCard";
import RecommendationCard from "./RecommendationCard";
import InterviewQuestions from "./InterviewQuestions";
import LoadingSpinner from "./LoadingSpinner";
import FileUpload from "./FileUpload";

export default function UploadForm() {
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const analyzeResume = async () => {
    if (!file || !jobDescription) {
      alert("Please enter a job description and upload a resume.");
      return;
    }

    const formData = new FormData();
    formData.append("job_description", jobDescription);
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await api.post("/resume/analyze", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Resume Analysis Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8">

        <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">
          Resume Analysis
        </h2>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">

          {/* Job Description */}
          <div className="lg:col-span-3 flex flex-col">

            <label className="font-semibold mb-3">
              Job Description
            </label>

            <textarea
              rows={11}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the complete job description here..."
              className="flex-1 border rounded-xl p-4 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

          </div>

          {/* Upload Resume */}
          <div className="lg:col-span-2 flex">

            <div className="w-full flex items-center">
              <FileUpload
                file={file}
                setFile={setFile}
              />
            </div>

          </div>

        </div>

        {/* Analyze Button */}
        <div className="mt-8">

          <button
            onClick={analyzeResume}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-4 rounded-xl transition duration-300 shadow-md hover:shadow-lg"
          >
            {loading ? "Analyzing Resume..." : "Analyze Resume"}
          </button>

        </div>

      </div>

      {/* Loading */}
      {loading && <LoadingSpinner />}

      {/* Dashboard */}
      {result && (

        <div className="mt-10 space-y-8">

          {/* Candidate + Match Score + Recommendation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <CandidateCard result={result} />

            <div className="space-y-6">

              <MatchScoreCard
                score={result.match_score}
              />

              <RecommendationCard
                recommendation={result.recommendation}
              />

            </div>

          </div>

          {/* Summary */}
          <SummaryCard
            summary={result.candidate_summary}
          />

          {/* Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <SkillsCard
              title="Matching Skills"
              skills={result.matching_skills}
              color="bg-gradient-to-r from-green-500 to-emerald-600"
            />

            <SkillsCard
              title="Missing Skills"
              skills={result.missing_skills}
              color="bg-gradient-to-r from-red-500 to-rose-600"
            />

          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <SkillsCard
              title="Strengths"
              skills={result.strengths}
              color="bg-gradient-to-r from-blue-600 to-indigo-600"
            />

            <SkillsCard
              title="Weaknesses"
              skills={result.weaknesses}
              color="bg-gradient-to-r from-yellow-500 to-orange-500"
            />

          </div>

          {/* Interview Questions */}
          <InterviewQuestions
            questions={result.interview_questions}
          />

        </div>

      )}

    </>
  );
}