import {
  FaCheckCircle,
  FaTimesCircle,
  FaThumbsUp,
  FaExclamationTriangle,
} from "react-icons/fa";

interface Props {
  title: string;
  skills: string[];
  color: string;
}

export default function SkillsCard({
  title,
  skills,
  color,
}: Props) {
  const getIcon = () => {
    switch (title) {
      case "Matching Skills":
        return <FaCheckCircle className="text-white text-xl" />;

      case "Missing Skills":
        return <FaTimesCircle className="text-white text-xl" />;

      case "Strengths":
        return <FaThumbsUp className="text-white text-xl" />;

      case "Weaknesses":
        return (
          <FaExclamationTriangle className="text-white text-xl" />
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

      {/* Header */}
      <div className={`${color} text-white px-6 py-4`}>

        <div className="flex items-center gap-3">

          {getIcon()}

          <h2 className="text-xl font-bold">
            {title}
          </h2>

        </div>

      </div>

      {/* Content */}
      <div className="p-6">

        <div className="flex flex-wrap gap-3">

          {skills.map((skill, index) => (

            <span
              key={index}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition"
            >
              {skill}
            </span>

          ))}

        </div>

      </div>

    </div>
  );
}