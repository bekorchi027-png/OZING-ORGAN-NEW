'use client';

import { useState } from 'react';
import { Plus, Trash, Upload, Save } from 'lucide-react';
import { db, storage } from '../../lib/firebase/firebase'; // Firebase sozlamalarini import qilish
import { collection, addDoc, serverTimestamp } from "firebase/firestore"; 
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const AdminPage = () => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(0);
  const [image, setImage] = useState(null);
  const [hashtags, setHashtags] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const textbooks = [
    'Tarix 5-sinf', 'Tarix 6-sinf', 'Tarix 7-sinf', 'Tarix 8-sinf',
    'Tarix 9-sinf', 'Tarix 10-sinf', 'Tarix 11-sinf',
    'Jahon Tarixi 7-sinf', 'Jahon Tarixi 8-sinf', 'Jahon Tarixi 9-sinf', 'Jahon Tarixi 10-sinf', 'Jahon Tarixi 11-sinf',
    'Geografiya 5-sinf', 'Geografiya 6-sinf', 'Geografiya 7-sinf', 'Geografiya 8-sinf', 'Geografiya 9-sinf', 'Geografiya 10-sinf',
  ];

  const resetForm = () => {
    setQuestion('');
    setOptions(['', '', '', '']);
    setCorrectAnswerIndex(0);
    setImage(null);
    setHashtags('');
    setBookTitle('');
    // Fayl inputini tozalash uchun
    if(document.getElementById('file-upload')){
        document.getElementById('file-upload').value = '';
    }
  }

  const handleAddOption = () => {
    setOptions([...options, '']);
  };

  const handleRemoveOption = (index) => {
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
    if (correctAnswerIndex === index) {
        setCorrectAnswerIndex(0);
    }
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        let imageURL = '';
        // 1. Rasm mavjud bo'lsa, uni Storage'ga yuklash
        if (image) {
            const imageRef = ref(storage, `question_images/${Date.now()}_${image.name}`);
            const snapshot = await uploadBytes(imageRef, image);
            imageURL = await getDownloadURL(snapshot.ref);
        }

        // 2. Ma'lumotlarni Firestore'ga saqlash
        await addDoc(collection(db, "questions"), {
            question_text: question,
            options: options,
            correctAnswerIndex: correctAnswerIndex,
            imageURL: imageURL,
            hashtags: hashtags.split(',').map(h => h.trim()).filter(h => h !== ''), // Bo'sh xeshteglarni olib tashlash
            bookTitle: bookTitle,
            createdAt: serverTimestamp()
        });

        alert('Savol muvaffaqiyatli saqlandi!');
        resetForm(); // Formani tozalash

    } catch (error) {
        console.error("Xatolik: ", error);
        alert(`Xatolik yuz berdi: ${error.message}`);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Yon panel */}
      <aside className="w-64 bg-white shadow-md hidden md:block">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-blue-600">Boshqaruv</h2>
        </div>
        <nav className="mt-6">
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 bg-blue-50 text-blue-600 font-semibold">
            Test Qo'shish
          </a>
        </nav>
      </aside>

      {/* Asosiy kontent */}
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Yangi Test Savoli Qo'shish</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Savol kiritish maydoni */}
            <div>
              <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">Savol matni</label>
              <textarea
                id="question"
                rows="4"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Savolni shu yerga yozing..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                required
              ></textarea>
            </div>

            {/* Javob variantlari */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Javob variantlari</label>
                <div className="space-y-3">
                    {options.map((option, index) => (
                        <div key={index} className="flex items-center space-x-3">
                            <input 
                                type="radio" 
                                name="correctAnswer" 
                                checked={correctAnswerIndex === index} 
                                onChange={() => setCorrectAnswerIndex(index)} 
                                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                            />
                            <input
                                type="text"
                                className="flex-1 p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder={`Variant ${index + 1}`}
                                value={option}
                                onChange={(e) => handleOptionChange(index, e.target.value)}
                                required
                            />
                            <button type="button" onClick={() => handleRemoveOption(index)} className="p-2 text-gray-400 hover:text-red-600" disabled={isLoading}>
                                <Trash size={20} />
                            </button>
                        </div>
                    ))}
                </div>
                <button 
                    type="button" 
                    onClick={handleAddOption} 
                    className="mt-3 inline-flex items-center px-4 py-2 border border-dashed border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                    disabled={isLoading}
                >
                    <Plus size={16} className="mr-2" />
                    Variant qo'shish
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Rasm yuklash */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Rasm yuklash (ixtiyoriy)</label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                            <Upload size={40} className="mx-auto text-gray-400" />
                            <div className="flex text-sm text-gray-600">
                                <label htmlFor="file-upload" className={`relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500 ${isLoading ? 'opacity-50' : ''}`}>
                                    <span>Fayl tanlang</span>
                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" disabled={isLoading} />
                                </label>
                                <p className="pl-1">yoki bu yerga torting</p>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF 10MB gacha</p>
                        </div>
                    </div>
                    {image && <p className="mt-2 text-sm text-gray-500">Tanlangan fayl: {image.name}</p>}
                </div>

                {/* Kitob tanlash va Xeshteglar */}
                <div className="space-y-6">
                    <div>
                        <label htmlFor="book-title" className="block text-sm font-medium text-gray-700 mb-2">Darslikni tanlang</label>
                        <select
                            id="book-title"
                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            value={bookTitle}
                            onChange={(e) => setBookTitle(e.target.value)}
                            required
                            disabled={isLoading}
                        >
                            <option value="" disabled>Darslikni tanlang...</option>
                            {textbooks.map(book => (
                                <option key={book} value={book}>{book}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="hashtags" className="block text-sm font-medium text-gray-700 mb-2">Xeshteglar (vergul bilan ajrating)</label>
                        <input
                            type="text"
                            id="hashtags"
                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder="#Temuriylar, #7-sinf, #Tarix"
                            value={hashtags}
                            onChange={(e) => setHashtags(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>
                </div>
            </div>

            {/* Saqlash tugmasi */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Saqlanmoqda...
                    </>
                ) : (
                    <>
                        <Save size={20} className="mr-2" />
                        Saqlash
                    </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AdminPage;
