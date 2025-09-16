import React from 'react';

const LoadingScreen = () => {
  return (
    <div className=" inset-0 bg-color flex items-center justify-center">
      <div className="relative w-32 h-32">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 relative">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute w-4 bg-blue-500 rounded-full bottom-0 left-1/2 transform -translate-x-1/2"
                style={{
                  height: '40%',
                  animation: `waveAnimation 1.2s infinite ease-in-out ${i * 0.1}s`,
                  left: `${i * 8 + 14}px`,
                  opacity: 0.4 + (i * 0.2),
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes waveAnimation {
          0%, 100% {
            height: 40%;
          }
          50% {
            height: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;