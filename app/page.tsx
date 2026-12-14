'use client';

import Image from "next/image";
import { useState } from "react";
import { SiLinux } from "react-icons/si";
import { FaWindows } from "react-icons/fa";

const translations = {
  en: {
    switchLanguage: "العربية",
    switchLanguageLabel: "Switch language to Arabic",
    heroTitle: "Secure Messaging",
    heroSubtitle: "For Everyone",
    heroDescription:
      "Wansah is a modern chat platform focused on privacy, encryption, and simplicity.",
    getStarted: "Get Started",
    loginImageAlt: "Wansah login screen",
    downloadTitle: "Download Wansah",
    close: "Close",
    goalsTitle: "Goals 🚀",
    privateChatsTitle: "Private Chats",
    privateChatsDescription:
      "Secure conversations with modern privacy features.",
    appImageAlt: "Wansah app screen",
    encryptedMessagesTitle: "Encrypted Messages",
    encryptedMessagesDescription:
      "End-to-end encryption keeps messages protected.",
    encryptionImageAlt: "End-to-end encryption screen",
    easyForAllTitle: "Easy For All",
    easyForAllDescription:
      "Clean and simple design anyone can use easily.",
    settingsImageAlt: "Wansah settings screen",
    footer: "© 2026 Wansah — Secure Communication Platform",
  },
  ar: {
    switchLanguage: "English",
    switchLanguageLabel: "تغيير اللغة إلى الإنجليزية",
    heroTitle: "مراسلة آمنة",
    heroSubtitle: "للجميع",
    heroDescription:
      "ونسة منصة دردشة حديثة تركز على الخصوصية والتشفير والبساطة.",
    getStarted: "ابدأ الآن",
    loginImageAlt: "شاشة تسجيل الدخول إلى ونسة",
    downloadTitle: "تنزيل ونسة",
    close: "إغلاق",
    goalsTitle: "أهدافنا 🚀",
    privateChatsTitle: "محادثات خاصة",
    privateChatsDescription: "محادثات آمنة مع ميزات خصوصية حديثة.",
    appImageAlt: "شاشة تطبيق ونسة",
    encryptedMessagesTitle: "رسائل مشفّرة",
    encryptedMessagesDescription:
      "يحافظ التشفير التام بين الطرفين على حماية رسائلك.",
    encryptionImageAlt: "شاشة التشفير التام بين الطرفين",
    easyForAllTitle: "سهلة للجميع",
    easyForAllDescription: "تصميم واضح وبسيط يسهل على الجميع استخدامه.",
    settingsImageAlt: "شاشة إعدادات ونسة",
    footer: "© 2026 ونسة — منصة  دردشة آمنة",
  },
};

export default function Home() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [showCard, setShowCard] = useState(false);
  const copy = translations[lang];

  function changeLang() {
    setLang((currentLang) => (currentLang === "ar" ? "en" : "ar"));
  }

  return (
    <div
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen flex flex-col bg-[#2668da] text-white"
    >

      {/* Header */}
      <header className="bg-[#02245e] shadow-lg">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

          <h1 className="text-4xl font-bold tracking-wide">
            Wansah
          </h1>

          <div className="flex gap-4">
            {/* <button className="bg-white text-[#02245e] px-5 py-2 rounded-xl font-semibold hover:scale-105 transition">
              Log In
            </button>

            <button className="bg-[#5f9cff] px-5 py-2 rounded-xl font-semibold hover:bg-[#80b3ff] transition">
              Sign Up
            </button> */}
            <button
              className="bg-white text-[#02245e] px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
              onClick={changeLang}
              aria-label={copy.switchLanguageLabel}
            >
              {copy.switchLanguage}
            </button>
          </div>

        </nav>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12">

        {/* Hero Section */}
        <section className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h2 className="text-5xl font-bold leading-tight mb-6">
              {copy.heroTitle}
              <br />
              {copy.heroSubtitle}
            </h2>

            <p className="text-lg text-blue-100 mb-8">
              {copy.heroDescription}
            </p>

            <button
              disabled
              onClick={() => setShowCard(true)}
              className="bg-white text-[#02245e] px-7 py-3 rounded-2xl text-lg font-bold hover:scale-105 transition"
            >
              {copy.getStarted}
            </button>
          </div>

          <div className="flex justify-center">
            <Image
              src="/login-view.png"
              alt={copy.loginImageAlt}
              width={500}
              height={500}
              className="rounded-3xl shadow-2xl"
            />
          </div>
          {showCard && (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

              <div className="bg-white text-black p-8 rounded-3xl shadow-2xl w-[300px] text-center">

                <h2 className="text-2xl font-bold mb-4">
                  {copy.downloadTitle}
                </h2>

                <div className="flex flex-col gap-3">

                  <a
                    href="/wansah-linux-x86.zip"
                    download
                    className="bg-black text-white py-3 rounded-xl flex items-center justify-center gap-3 font-semibold hover:scale-105 transition"
                  >
                    <SiLinux size={22} />
                    Linux
                  </a>

                  <a
                    href="/wansah-win32-x86.zip"
                    download
                    className="bg-blue-600 text-white py-3 rounded-xl flex items-center justify-center gap-3 font-semibold hover:scale-105 transition"
                  >
                    <FaWindows size={22} />
                    Windows
                  </a>

                </div>

                <button
                  onClick={() => setShowCard(false)}
                  className="mt-5 text-sm text-gray-500"
                >
                  {copy.close}
                </button>

              </div>

            </div>
          )}
        </section>

        {/* Goals */}
        <section className="mt-24">

          <h2 className="text-4xl font-bold text-center mb-14">
            {copy.goalsTitle}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Card 1 */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-xl hover:scale-105 transition">

              <div className="relative w-full h-64 mb-5 overflow-hidden rounded-2xl">
                <Image
                  src="/app-view.png"
                  alt={copy.appImageAlt}
                  fill
                  className="object-contain"
                />
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {copy.privateChatsTitle}
              </h3>

              <p className="text-blue-100">
                {copy.privateChatsDescription}
              </p>

            </div>

            {/* Card 2 */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-xl hover:scale-105 transition">

              <div className="relative w-full h-64 mb-5">
                <Image
                  src="/e2ee-view.jpg"
                  alt={copy.encryptionImageAlt}
                  fill
                  className="object-cover rounded-2xl"
                />
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {copy.encryptedMessagesTitle}
              </h3>

              <p className="text-blue-100">
                {copy.encryptedMessagesDescription}
              </p>

            </div>

            {/* Card 3 */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-xl hover:scale-105 transition">

              <div className="relative w-full h-64 mb-5 overflow-hidden rounded-2xl">
                <Image
                  src="/setting-view.png"
                  alt={copy.settingsImageAlt}
                  fill
                  className="object-contain"
                />
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {copy.easyForAllTitle}
              </h3>

              <p className="text-blue-100">
                {copy.easyForAllDescription}
              </p>

            </div>

          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#02245e] py-6 text-center text-blue-100 mt-16">
        {copy.footer}
      </footer>

    </div>
  );
}