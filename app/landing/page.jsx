import Hero from "../hero/page";
import ProblemSection from "../problem-section/page";

function LandingPage() {
  return (
    <div className="min-h-screen w-full border">
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl bg-blur backdrop-blur-2xl shadow-md rounded-full px-8 py-3 flex justify-between items-center">
        
        <div className="text-2xl font-bold">
          <span className="text-black">TaxInvoice</span>
        </div>

        <ul className="flex gap-6 font-medium text-black">
          <li className="cursor-pointer hover:text-blue-500">Home</li>
          <li className="cursor-pointer hover:text-blue-500">About</li>
          <li className="cursor-pointer hover:text-blue-500">Contact</li>
        </ul>
      </nav>

      <Hero />
      <div >
        <ProblemSection />
      </div>
    </div>
  );
}

export default LandingPage;