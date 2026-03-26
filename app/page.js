
import { ArrowRight, BookOpen, BrainCircuit, BookText, History } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-800">
      {/* Navigatsiya */}
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <BookOpen className="h-8 w-8 text-blue-600" />
          <span className="text-2xl font-bold text-gray-900">O‘zing O‘rgan</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Xususiyatlar</a>
          <a href="#history" className="text-gray-600 hover:text-blue-600 transition-colors">Tarix</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Kirish</a>
        </nav>
        <button className="md:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Xatolaringizdan o&apos;rganing va tarixdan mukammal natijaga erishing.
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-gray-600">
            Markaziy Osiyo tarixi, Temuriylar va Mo&apos;g&apos;ullar davrini chuqur tahlil bilan o&apos;rganing. Bizning tizim siz adashgan savollarni yod olgingizcha qayta taqdim etadi.
          </p>
          <div className="mt-8">
            <a href="#" className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-transform transform hover:-translate-y-1">
              Bepul boshlash
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </section>

        {/* Xususiyatlar Bo'limi */}
        <section id="features" className="bg-gray-50 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Noyob qiymat taklifi</h2>
              <p className="mt-2 text-lg text-gray-600">Platformamizning asosiy ustunliklari</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="flex justify-center items-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                        <BookText className="h-8 w-8 text-blue-600" />
                    </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Xatolar kutubxonasi</h3>
                <p className="text-gray-600">Har bir xatoingiz alohida sifat va tahlil. Xatolaringizni ko'rib chiqing va ulardan saboq oling.</p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="flex justify-center items-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                        <BrainCircuit className="h-8 w-8 text-blue-600" />
                    </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Aqlli takrorlash</h3>
                <p className="text-gray-600">Tizim siz qiynalgan savollarni aniqlab, ularning eslab qolishingizga yordam beradi.</p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="flex justify-center items-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                        <History className="h-8 w-8 text-blue-600" />
                    </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Akademik manbalar</h3>
                <p className="text-gray-600">Tarixiy matnlarning chuqur va ilmiy tahlili. Manbalar bilan tanishing va bilimingizni mustahkamlang.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tarix Bo'limi */}
        <section id="history" className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Tarix olamiga sayohat</h2>
                <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
                Biz bilan Amir Temur davri, Chig'atoy ulusi va boshqa Markaziy Osiyo tarixining muhim bosqichlarini chuqur o'rganing.
                </p>
                <div className="mt-8">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Registan_square_Samarkand_Uzbekistan_02.jpg/1280px-Registan_square_Samarkand_Uzbekistan_02.jpg" alt="Registon maydoni" className="rounded-lg shadow-xl mx-auto" />
                </div>
            </div>
        </section>
      </main>

      {/* Pastki qism */}
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <span className="text-xl font-bold">O‘zing O‘rgan</span>
            </div>
            <div className="flex space-x-6">
              <a href="#features" className="hover:text-blue-400">Xususiyatlar</a>
              <a href="#history" className="hover:text-blue-400">Tarix</a>
              <a href="#" className="hover:text-blue-400">Kirish</a>
            </div>
          </div>
          <div className="mt-6 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} O'zing O'rgan. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
