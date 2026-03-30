import Image from "next/image";

import LandingPage from "./landing/page";

export default function Home() {
  return (
    <div style={{ fontFamily: "Hubot Sans, sans-serif" }} className="flex font-hubot min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-blue-200">
      <main className="flex min-h-screen w-full flex-col items-center justify-between py-32 px-16 bg-white dark:bg-blue-200 sm:items-start">
        <LandingPage />
      </main>
    </div>
  );
}
