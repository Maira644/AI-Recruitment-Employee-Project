import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaGraduationCap,
  FaBriefcase,
} from "react-icons/fa";

interface Props {
  result: any;
}

export default function CandidateCard({ result }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">

        <div className="flex items-center gap-4">

          <FaUserCircle size={55} />

          <div>
            <h2 className="text-2xl font-bold">
              {result.candidate_name}
            </h2>

            <p className="text-blue-100">
              Candidate Profile
            </p>

          </div>

        </div>

      </div>

      {/* Body */}
      <div className="p-6 space-y-5">

        <div className="flex items-center gap-4">
          <FaEnvelope className="text-blue-600 text-xl" />
          <span className="text-gray-700">
            {result.email}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <FaPhone className="text-green-600 text-xl" />
          <span className="text-gray-700">
            {result.phone}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <FaGraduationCap className="text-purple-600 text-xl" />
          <span className="text-gray-700">
            {result.education}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <FaBriefcase className="text-orange-500 text-xl" />
          <span className="text-gray-700">
            {result.experience}
          </span>
        </div>

      </div>

    </div>
  );
}