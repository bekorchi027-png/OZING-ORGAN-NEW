
import { Search } from 'lucide-react';

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-700">
        <div className="text-center">
            <div className="inline-block mb-4 relative">
                {/* Tarixchi silueti */}
                <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor" className="text-blue-500">
                    <path d="M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 4c-3.31 0-6 1.34-6 3v2h12v-2c0-1.66-2.69-3-6-3zm-4 3v-1.1c.33-.35 1.43-1.16 3-1.4.15-.02.3-.04.45-.06-.8.46-1.45 1.12-1.95 1.96H8zm8 0h-2.5c-.5-.84-1.15-1.5-1.95-1.96.15.02.3.04.45.06 1.57.24 2.67 1.05 3 1.4V17h-2.5z"/>
                </svg>
                {/* Durbin */}
                 <div className="absolute -right-4 -top-2 transform rotate-12">
                    <Search className="h-8 w-8 text-gray-600" />
                </div>
            </div>
            <h2 className="text-2xl font-semibold">Savollar yuklanmoqda...</h2>
            <p className="mt-2 text-md">Tarix sahifalarini varaqlayapmiz.</p>
        </div>
    </div>
  );
};

export default Loading;
