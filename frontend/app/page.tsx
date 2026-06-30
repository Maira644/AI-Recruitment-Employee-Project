import UploadForm from "@/components/UploadForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100">

      <div className="max-w-6xl mx-auto py-12">

        <h1 className="text-5xl font-extrabold text-center mb-12 text-blue-900">
          AI Recruitment Employee
        </h1>

        <UploadForm />

      </div>

    </main>
  );
}