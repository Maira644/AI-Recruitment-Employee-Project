import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
} from "react-icons/fa";

interface Props {
  recommendation: string;
}

export default function RecommendationCard({
  recommendation,
}: Props) {

  let bg = "";
  let icon = null;
  let title = "";

  const rec = recommendation.toLowerCase().trim();

  if (rec === "recommended for interview") {
    bg = "from-green-500 to-emerald-600";
    icon = <FaCheckCircle size={28} />;
    title = "Recommended for Interview";
  }

  else if (rec === "consider for interview") {
    bg = "from-yellow-500 to-orange-500";
    icon = <FaExclamationTriangle size={28} />;
    title = "Needs Further Review";
  }

  else {
    bg = "from-red-500 to-rose-600";
    icon = <FaTimesCircle size={28} />;
    title = "Not Recommended";
  }

  return (
    <div
      className={`bg-gradient-to-r ${bg} rounded-2xl shadow-lg text-white p-5`}
    >
      <div className="flex items-center gap-4">
        {icon}

        <div>
          <h2 className="text-lg font-bold">
            Final Recommendation
          </h2>

          <p className="text-white/90 text-sm mt-1">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}