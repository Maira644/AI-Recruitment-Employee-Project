import { FaComments } from "react-icons/fa";

interface Props {
  questions: string[];
}

export default function InterviewQuestions({ questions }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4">

        <div className="flex items-center gap-3">

          <FaComments size={22} />

          <div>
            <h2 className="text-xl font-bold">
              Recommended Interview Questions
            </h2>

            <p className="text-sm text-blue-100">
              Generated based on the candidate's resume and job requirements
            </p>

          </div>

        </div>

      </div>

      {/* Questions */}
      <div className="p-5 space-y-3">

        {questions.map((question, index) => (

          <div
            key={index}
            className="flex items-start gap-4 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 hover:bg-blue-100 transition duration-300"
          >

            {/* Number */}
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold shrink-0 mt-1">
              {index + 1}
            </div>

            {/* Question */}
            <p className="text-gray-700 text-[15px] leading-6">
              {question}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}