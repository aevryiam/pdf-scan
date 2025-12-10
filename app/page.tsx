import ScannerPage from "@/modules/scanner/page";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-purple-600 text-white py-4 px-6 shadow-md">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold">Pocket PDF Scanner & Editor</h1>
          <p className="text-purple-100 text-sm mt-1">
            Scan dokumen, konversi ke teks, dan export ke PDF
          </p>
        </div>
      </div>
      <main>
        <ScannerPage />
      </main>
    </div>
  );
}
