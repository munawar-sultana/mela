export default function Page() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold text-indigo-700 mb-4">WebMela</h1>
      <p className="text-gray-600 mb-6">Sab websites ek hi jagah!</p>
      <div className="rounded-xl overflow-hidden shadow-md max-w-md w-full">
        {/* Hero image in /public/webmela.jpg */}
        <img src="/webmela.jpg" alt="WebMela" className="w-full h-72 object-cover" />
      </div>
    </main>
  )
}