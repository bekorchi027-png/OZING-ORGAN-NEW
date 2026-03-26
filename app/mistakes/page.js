
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { doc, getDoc, collection, getDocs, query, where, documentId } from 'firebase/firestore';
import { db } from '../../lib/firebase/firebase';
import { useAuth } from '../../context/AuthContext';
import Loading from '../../components/Loading';
import Link from 'next/link';
import { History, BrainCircuit } from 'lucide-react';

const MistakesPage = () => {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [mistakeQuestions, setMistakeQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            router.push('/');
            return;
        }

        const fetchMistakes = async () => {
            try {
                const userMistakesRef = doc(db, "user_mistakes", user.uid);
                const userMistakesSnap = await getDoc(userMistakesRef);

                if (userMistakesSnap.exists() && userMistakesSnap.data().mistakes && userMistakesSnap.data().mistakes.length > 0) {
                    const mistakeIds = userMistakesSnap.data().mistakes;
                    
                    const questionsData = [];
                    // Firestore 'in' so'rovi 10 ta argument bilan cheklangan, shuning uchun ID'larni bo'laklarga bo'lamiz
                    for (let i = 0; i < mistakeIds.length; i += 10) {
                        const chunk = mistakeIds.slice(i, i + 10);
                        const q = query(collection(db, 'questions'), where(documentId(), 'in', chunk));
                        const querySnapshot = await getDocs(q);
                        querySnapshot.forEach(d => questionsData.push({ id: d.id, ...d.data() }));
                    }
                    
                    setMistakeQuestions(questionsData);
                    if (questionsData.length === 0) {
                         setError("Hozircha xatolaringiz yo'q. Ajoyib!");
                    }
                } else {
                    setError("Hozircha xatolaringiz yo'q. Ajoyib!");
                }

            } catch (err) {
                console.error(err);
                setError("Xatoliklarni yuklashda muammo yuz berdi.");
            } finally {
                setLoading(false);
            }
        };

        fetchMistakes();

    }, [user, authLoading, router]);

    if (loading || authLoading) return <Loading />;

    return (
        <div className="min-h-[calc(100vh-80px)] container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center space-x-3 mb-6">
                 <History className="h-8 w-8 text-blue-600"/>
                 <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Xatolar Kutubxonasi</h1>
            </div>

            {error ? (
                 <div className="text-center py-20">
                    <p className="text-lg text-gray-600">{error}</p>
                     <Link href="/" className="mt-4 inline-flex items-center px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700">
                        Bosh Sahifa
                    </Link>
                </div>
            ) : mistakeQuestions.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {mistakeQuestions.map(q => (
                        <div key={q.id} className="bg-white rounded-xl shadow-lg p-5 flex flex-col justify-between hover:shadow-xl transition-shadow">
                           <div>
                             <p className="text-xs text-gray-500 mb-2 bg-gray-100 inline-block px-2 py-1 rounded">{q.bookTitle}</p>
                             <p className="font-semibold text-gray-800 mb-4">{q.question_text}</p>
                           </div>
                            <Link href={`/test?practice=${q.id}`} className="mt-4 w-full inline-flex justify-center items-center px-4 py-2.5 text-sm font-medium text-blue-700 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors">
                                <BrainCircuit size={16} className="mr-2" /> Mashq Qilish
                            </Link>
                        </div>
                    ))}
                </div>
            ) : (
                <Loading />
            )}
        </div>
    );
};

export default MistakesPage;
