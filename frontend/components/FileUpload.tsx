"use client";

import { FaCloudUploadAlt, FaFilePdf } from "react-icons/fa";

interface Props {
  file: File | null;
  setFile: React.Dispatch<React.SetStateAction<File | null>>;
}

export default function FileUpload({ file, setFile }: Props) {

  const fileSize =
    file ? (file.size / 1024).toFixed(1) + " KB" : "";

  return (
    <div>

      <label className="font-semibold mb-3 block">
        Upload Resume
      </label>

      <div className="border-2 border-dashed border-blue-300 rounded-2xl p-5 bg-blue-50 hover:bg-blue-100 transition duration-300">

        {file ? (

          <div className="text-center">

            <FaFilePdf
              className="mx-auto text-red-500 mb-4"
              size={60}
            />

            <h3 className="text-xl font-semibold">
              {file.name}
            </h3>

            <p className="text-gray-500 mt-2">
              Size: {fileSize}
            </p>

            <p className="text-green-600 font-semibold mt-3">
              ✅ Resume uploaded successfully
            </p>

            <p className="text-gray-500 text-sm mt-1">
              Ready for AI Analysis
            </p>

            <label className="inline-block mt-6 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition">

              Change Resume

              <input
                hidden
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  if (e.target.files) {
                    setFile(e.target.files[0]);
                  }
                }}
              />

            </label>

          </div>

        ) : (

          <div className="text-center">

            <FaCloudUploadAlt
              className="mx-auto text-blue-500 mb-5"
              size={48}
            />

            <h3 className="text-xl font-bold">
              Upload Your Resume
            </h3>

            <p className="text-gray-500 mt-2">
              Drag & Drop your PDF or DOCX here
            </p>

            <p className="text-gray-400 text-xs">
              Maximum File Size: 5 MB
            </p>

            <label className="inline-block mt-5 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition">

              Browse Files

              <input
                hidden
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  if (e.target.files) {
                    setFile(e.target.files[0]);
                  }
                }}
              />

            </label>

          </div>

        )}

      </div>

    </div>
  );
}