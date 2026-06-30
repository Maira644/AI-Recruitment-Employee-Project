import { FaRobot } from "react-icons/fa";

interface Props {
  summary: string;
}

export default function SummaryCard({ summary }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4">

        <div className="flex items-center gap-3">

          <FaRobot size={24} />

          <div>
            <h2 className="text-xl font-bold">
              AI Candidate Summary
            </h2>

            <p className="text-sm text-blue-100">
              Generated from resume and job description
            </p>

          </div>

        </div>

      </div>

      {/* Body */}

      <div className="p-6">

        <div className="space-y-4">
          {summary
            .split(". ")
            .filter((line) => line.trim() !== "")
            .map((line, index) => (
           <p
            key={index}
            className="text-gray-700 leading-8 text-justify"
           >
            {line}.
           </p>
        ))}
    </div>

      </div>

    </div>
  );
}