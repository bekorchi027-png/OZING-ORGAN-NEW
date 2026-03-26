'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { collection, getDocs, query, where, doc, setDoc, arrayUnion, getDoc, documentId } from 'firebase/firestore';
import { db } from '../../lib/firebase/firebase';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import Loading from '../../components/Loading';
import Link from 'next/link';

// Fisher-Yates (aka Knuth) Shuffle
const shuffleArray = (array) => {
    let currentIndex = array.length,  randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

const TestPage = () => {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();

    // Test rejimlarini aniqlash
    const practiceQuestionId = searchParams.get('practice');
    const isPracticeMode = !!practiceQuestionId;
    const bookTitle = searchParams.get('book') || 'Tarix 7-sinf';

    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [attempts, setAttempts] = useState({});
    const [selectedOption, setSelectedOption] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);
    const [disabledOptions, setDisabledOptions] = useState([]);
    const [totalAnswered, setTotalAnswered] = useState(0);
    const [correctlyAnswered, setCorrectlyAnswered] = useState(0);

    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            router.push('/');
            return;
        }

        const fetchQuestions = async () => {
            setLoading(true);
            try {
                let fetchedQuestions = [];
                if (isPracticeMode) {
                    // Mashq rejimi: Faqat bitta savolni olish
                    const qDocRef = doc(db, "questions", practiceQuestionId);
                    const qDocSnap = await getDoc(qDocRef);
                    if (qDocSnap.exists()) {
                        fetchedQuestions = [{ id: qDocSnap.id, ...qDocSnap.data() }];
                    } else {
                        setError('Mashq uchun savol topilmadi.');
                    }
                } else {
                    // Oddiy rejim: Darslik bo'yicha savollarni olish
                    const q = query(collection(db, 'questions'), where('bookTitle', '==', bookTitle));
                    const querySnapshot = await getDocs(q);
                    const allQuestions = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                    if (allQuestions.length === 0) {
                        setError('Tanlangan mezonlar bo\'yicha savollar topilmadi.');
                    } else {
                        fetchedQuestions = shuffleArray(allQuestions);
                    }
                }
                setQuestions(fetchedQuestions);

            } catch (err) {
                console.error(err);
                setError('Savollarni yuklashda xatolik yuz berdi.');
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, [practiceQuestionId, isPracticeMode, bookTitle, user, authLoading, router]);
    
    const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);
    const progress = useMemo(() => questions.length > 0 ? ((totalAnswered + 1) / questions.length) * 100 : 0, [totalAnswered, questions]);
    const score = useMemo(() => totalAnswered > 0 ? (correctlyAnswered / totalAnswered) * 100 : 0, [correctlyAnswered, totalAnswered]);

    const handleOptionClick = async (optionIndex) => {
        if (selectedOption !== null) return;

        const questionId = currentQuestion.id;
        const currentAttempts = attempts[questionId] || 0;
        setAttempts({ ...attempts, [questionId]: currentAttempts + 1 });
        setSelectedOption(optionIndex);

        const correct = optionIndex === currentQuestion.correctAnswerIndex;
        setIsCorrect(correct);

        if (correct) {
             setCorrectlyAnswered(prev => prev + 1);
             // Mashq rejimida bo'lmaganda xatoni saqlash
            if (!isPracticeMode && currentAttempts >= 2 && user) {
                try {
                    const userMistakesRef = doc(db, "user_mistakes", user.uid);
                    await setDoc(userMistakesRef, { mistakes: arrayUnion(questionId) }, { merge: true });
                } catch (e) {
                    console.error("Xatoni saqlashda muammo:", e);
                }
            }

            setTimeout(() => {
                setTotalAnswered(prev => prev + 1);
                goToNextQuestion();
            }, 1200);

        } else {
            setDisabledOptions([...disabledOptions, optionIndex]);
            // Mashq rejimida bo'lmaganda savolni qayta joylash
            if (!isPracticeMode) {
                 setTimeout(() => {
                     if (questions.length > 1) {
                        const remainingQuestions = questions.filter((_, index) => index !== currentQuestionIndex);
                        const reinsertIndex = Math.floor(remainingQuestions.length / 2);
                        setQuestions([
                            ...remainingQuestions.slice(0, reinsertIndex),
                            currentQuestion,
                            ...remainingQuestions.slice(reinsertIndex)
                        ]);
                    }
                    setSelectedOption(null);
                    setIsCorrect(null);
                }, 1200);
            }
        }
    };
    
    const goToNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            setCurrentQuestionIndex(questions.length);
        }
        setSelectedOption(null);
        setIsCorrect(null);
        setDisabledOptions([]);
    };
    
    if (loading || authLoading) return <Loading />;
    if (error) return <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 text-red-500"><h2>Xatolik</h2><p>{error}</p></div>;
    if (!user) return null;

    // Test/Mashq tugaganini ko'rsatish ekrani
    if (currentQuestionIndex >= questions.length && questions.length > 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gray-50 p-4">
                <div className="text-center bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-md w-full">
                    <h2 className="text-3xl font-bold text-blue-600 mb-4">{isPracticeMode ? "Mashq Bajarildi!" : "Test Yakunlandi!"}</h2>
                    {!isPracticeMode && (
                        <>
                            <p className="text-xl text-gray-700">Umumiy natijangiz:</p>
                            <p className="text-6xl font-bold text-gray-800 my-4">{score.toFixed(1)}%</p>
                        </>
                    )}
                     <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                         <Link href="/mistakes" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors inline-flex items-center justify-center">
                           <ArrowLeft size={18} className="mr-2"/> Xatolar Ro'yxatiga
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-[calc(100vh-80px)] bg-gray-50 flex flex-col items-center p-4 sm:p-6">
            <div className="w-full max-w-4xl mx-auto">
                 {/* Jarayon satri (faqat test rejimida) */}
                {!isPracticeMode && (
                     <div className="mb-6">
                         <div className="flex justify-between items-center mb-2 text-sm text-gray-600">
                            <span>Jarayon: {totalAnswered} / {questions.length}</span>
                            <span>Natija: {score.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>
                )}
                {isPracticeMode && (
                    <div className="mb-4">
                        <Link href="/mistakes" className="inline-flex items-center text-sm font-medium text-blue-600 hover:underline">
                            <ArrowLeft size={16} className="mr-1" />
                            Orqaga
                        </Link>
                    </div>
                )}

                {/* Savol kartasi */}
                <div className="bg-white rounded-xl shadow-lg p-5 sm:p-6 md:p-8">
                    {currentQuestion ? (
                        <div>
                            <p className="text-sm text-gray-500 mb-2">Darslik: {currentQuestion.bookTitle}</p>
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-6">{currentQuestion.question_text}</h2>
                            
                            {currentQuestion.imageURL && (
                                <div className="my-6 flex justify-center">
                                    <img src={currentQuestion.imageURL} alt="Savol rasmi" className="max-h-60 sm:max-h-80 rounded-lg shadow-md" />
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mt-8">
                                {currentQuestion.options.map((option, index) => {
                                    const isSelected = selectedOption === index;
                                    const isDisabled = disabledOptions.includes(index);
                                    let buttonClass = 'border-gray-300 bg-white hover:bg-gray-100';

                                    if (isSelected) {
                                        buttonClass = isCorrect 
                                            ? 'bg-green-100 border-green-500 text-green-700' 
                                            : 'bg-red-100 border-red-500 text-red-700';
                                    }
                                    if(isDisabled) {
                                        buttonClass = 'bg-gray-200 border-gray-300 text-gray-500 cursor-not-allowed opacity-70 line-through';
                                    }

                                    return (
                                        <button 
                                            key={index}
                                            onClick={() => handleOptionClick(index)}
                                            disabled={selectedOption !== null || isDisabled}
                                            className={`w-full text-left p-4 sm:p-5 rounded-lg border-2 transition-all duration-300 flex items-center justify-between text-base sm:text-lg ${buttonClass}`}
                                        >
                                            <span className="flex-1">{option}</span>
                                            {isSelected && isCorrect && <CheckCircle className="text-green-600" />}
                                            {isSelected && !isCorrect && <XCircle className="text-red-600" />}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ) : (
                         <div className="text-center text-gray-500 py-10">Savol topilmadi.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TestPage;
