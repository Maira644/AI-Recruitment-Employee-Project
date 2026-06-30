import { FaCheckCircle, FaExclamationTriangle, FaTimesCircle } from "react-icons/fa";

interface Props {
  score: number;
}

export default function MatchScoreCard({ score }: Props) {

  const radius = 70;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const strokeDashoffset =
    circumference - (score / 100) * circumference;

  let status = "";
  let color = "";

  if (score >= 80) {
    status = "Excellent Match";
    color = "#16a34a";
  } else if (score >= 60) {
    status = "Good Match";
    color = "#f59e0b";
  } else {
    status = "Poor Match";
    color = "#dc2626";
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-xl font-bold text-center mb-6">
        Match Score
      </h2>

      <div className="flex justify-center">

        <svg width="180" height="180">

          <circle
            stroke="#e5e7eb"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx="90"
            cy="90"
          />

          <circle
            stroke={color}
            fill="transparent"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            r={normalizedRadius}
            cx="90"
            cy="90"
            style={{
              transition: "stroke-dashoffset 1.2s ease",
              transform: "rotate(-90deg)",
              transformOrigin: "50% 50%",
            }}
          />

          <text
            x="90"
            y="98"
            textAnchor="middle"
            fontSize="30"
            fontWeight="bold"
            fill={color}
          >
            {score}%
          </text>

        </svg>

      </div>

      <div className="mt-5 text-center">

        {score >= 80 && (
          <FaCheckCircle
            className="mx-auto text-green-600 mb-2"
            size={32}
          />
        )}

        {score >= 60 && score < 80 && (
          <FaExclamationTriangle
            className="mx-auto text-yellow-500 mb-2"
            size={32}
          />
        )}

        {score < 60 && (
          <FaTimesCircle
            className="mx-auto text-red-600 mb-2"
            size={32}
          />
        )}

        <h3
          className="text-xl font-bold"
          style={{ color }}
        >
          {status}
        </h3>

        <p className="text-gray-500 mt-2">
          AI evaluation based on skills,
          education, experience and
          job description.
        </p>

      </div>

    </div>
  );
}