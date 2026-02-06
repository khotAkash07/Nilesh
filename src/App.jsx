import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';

const NO_PHRASES = [
    "No 💔",
    "Are you sure? 🥺",
    "What if I ask nicely? 🎀",
    "Pretty please 🍒",
    "With a cherry on top? 🍨",
    "What about a puppy? 🐶",
    "PLEASE 🙏",
    "But I love you 🥺",
    "I am going to die ☠️",
    "Yep, I'm dead 👻",
    "ok ur talking to a ghost 👻",
    "please babe 😭",
    ":("
];

// Floating Hearts Background Component
const FloatingHearts = () => {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-pink-300 opacity-30 text-2xl md:text-4xl"
                    initial={{
                        x: Math.random() * window.innerWidth,
                        y: window.innerHeight + 100,
                        rotate: 0,
                        scale: Math.random() * 0.5 + 0.5
                    }}
                    animate={{
                        y: -100,
                        rotate: 360,
                        x: `calc(${Math.random() * 100}vw)`
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 10
                    }}
                >
                    ❤️
                </motion.div>
            ))}
        </div>
    );
};

function App() {
    const [step, setStep] = useState(0);
    const [noCount, setNoCount] = useState(0);
    const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
    const [isDestroyed, setIsDestroyed] = useState(false);

    // flyingState: null | { x, y }
    const [flyingState, setFlyingState] = useState(null);

    const noBtnStaticRef = useRef(null);

    useEffect(() => {
        const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (step === 0) {
            const timer = setTimeout(() => {
                setStep(1);
            }, 3500);
            return () => clearTimeout(timer);
        }
    }, [step]);

    const handleStaticClick = () => {
        if (noBtnStaticRef.current) {
            const rect = noBtnStaticRef.current.getBoundingClientRect();
            setFlyingState({ x: rect.left, y: rect.top });
            setNoCount(prev => prev + 1);
        }
    };

    const getNoText = () => {
        return NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)];
    };

    return (
        <div className="h-screen w-screen flex justify-center items-center relative overflow-hidden bg-gradient-to-br from-red-100 via-pink-200 to-rose-300 font-['Poppins']">

            <FloatingHearts />

            <AnimatePresence mode="wait">

                {/* STAGE 1: INTRO */}
                {step === 0 && (
                    <motion.div
                        key="intro"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.2 }}
                        transition={{ duration: 1 }}
                        className="text-center text-rose-600 z-10 p-5"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="text-7xl md:text-9xl mb-6 drop-shadow-lg"
                        >
                            💌
                        </motion.div>
                        <h1 className="text-5xl md:text-7xl font-bold drop-shadow-sm text-rose-500">Wait...</h1>
                        <p className="text-2xl md:text-4xl mt-4 text-rose-800 font-light">I have a surprise for you...</p>
                    </motion.div>
                )}

                {/* STAGE 2: PROPOSAL */}
                {step === 1 && (
                    <motion.div
                        key="proposal"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.8 }}
                        className="bg-white/40 backdrop-blur-md rounded-[2rem] p-6 md:p-10 shadow-2xl text-center max-w-md w-[90%] z-10 border border-white/60 box-border"
                    >
                        <div className="rounded-2xl overflow-hidden shadow-xl mb-6 border-4 border-white/50">
                            <img
                                src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDdtZ2JiZDR0a3lvMWF4OG8yc3p6Ymdvd3g2d245amdveDhyYmx6eCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cLS1cfxvGOPVpf9g3y/giphy.gif"
                                alt="Love"
                                className="w-full h-auto object-cover"
                            />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-['Great_Vibes'] font-bold text-rose-600 mb-4 drop-shadow-sm">Will you be my valentine...!🥺👉👈</h1>

                        <div className="flex flex-col md:flex-row justify-center items-center gap-4 relative w-full min-h-[5rem]">

                            <motion.button
                                whileHover={{ scale: 1.1, backgroundColor: "#14b8a6" }} // teal-500
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-3 md:px-10 md:py-4 text-lg md:text-xl font-bold text-white bg-teal-400 rounded-full shadow-lg hover:shadow-xl transition-all z-20 font-['Poppins'] tracking-wide w-full md:w-auto"
                                onClick={() => setStep(2)}
                            >
                                Yes 💍
                            </motion.button>

                            {/* Static Button (visible only before flying) */}
                            {!flyingState && (
                                <motion.button
                                    ref={noBtnStaticRef}
                                    whileHover={{ scale: 1.05, backgroundColor: "#f43f5e" }} // rose-500
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleStaticClick}
                                    className="px-8 py-3 md:px-10 md:py-4 text-lg md:text-xl font-bold text-white bg-rose-400 rounded-full shadow-lg hover:shadow-xl z-10 whitespace-nowrap transition-all font-['Poppins'] tracking-wide w-full md:w-auto"
                                >
                                    {getNoText()}
                                </motion.button>
                            )}

                        </div>
                    </motion.div>
                )}

                {/* STAGE 3: SUCCESS */}
                {step === 2 && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-center text-rose-600 z-10 p-5 "
                    >
                        <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={500} gravity={0.1} />

                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-7xl md:text-9xl mb-8 filter drop-shadow-xl"
                        >
                            💖
                        </motion.div>

                        <h1 className="text-6xl md:text-8xl font-bold drop-shadow-lg mb-6 text-rose-500">YAYYY...!</h1>
                        <p className="text-2xl md:text-4xl font-medium drop-shadow-md leading-relaxed text-rose-700">
                            Loving you feels natural, like it was always meant to be.<br/>
                            In a world full of moments, you are my favorite one.<br/>
                            With you, love isn’t just a feeling—it’s home.<br/>
                            Every day I choose you, and I’d choose you again in every lifetime.<br/>
                            You walked into my life and quietly became everything.<br/>
                        </p>
                    </motion.div>
                )}

            </AnimatePresence>

            {/* ROOT LEVEL FLYING BUTTON */}
            {flyingState && !isDestroyed && (
                <FlyingButton
                    initialPos={flyingState}
                    windowSize={windowSize}
                    noCount={noCount}
                    setNoCount={setNoCount}
                    setIsDestroyed={setIsDestroyed}
                />
            )}

            {/* DESTROY EFFECT */}
            {isDestroyed && flyingState && (
                <motion.div
                    initial={{ scale: 0, opacity: 0, rotate: 0 }}
                    animate={{ scale: [0, 2, 1.5], opacity: [0, 1, 0], rotate: 360 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                        position: 'fixed',
                        left: flyingState.x,
                        top: flyingState.y,
                        zIndex: 100,
                        pointerEvents: 'none'
                    }}
                    className="text-6xl fixed"
                >
                    💥
                </motion.div>
            )}

        </div>
    );
}

function FlyingButton({ initialPos, windowSize, noCount, setNoCount, setIsDestroyed }) {
    const [position, setPosition] = useState(initialPos);

    useEffect(() => {
        moveButton();
    }, []);

    const moveButton = () => {
        if (noCount >= NO_PHRASES.length - 1) {
            setIsDestroyed(true);
            return;
        }

        // Adjust bounds for mobile vs desktop
        // On mobile, keep it safer
        const width = windowSize.width < 768 ? 120 : 150;
        const height = 60;

        const buffer = 20; // smaller buffer for mobile
        const minX = buffer;
        const maxX = windowSize.width - width - buffer;
        const minY = buffer;
        const maxY = windowSize.height - height - buffer;

        const safeMaxX = Math.max(minX, maxX);
        const safeMaxY = Math.max(minY, maxY);

        let newX = minX + Math.random() * (safeMaxX - minX);
        let newY = minY + Math.random() * (safeMaxY - minY);

        setPosition({ x: newX, y: newY });
        setNoCount(prev => prev + 1);
    };

    const getNoText = () => {
        return NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)];
    };

    return (
        <motion.button
            initial={{ left: initialPos.x, top: initialPos.y, opacity: 0 }}
            animate={{ left: position.x, top: position.y, opacity: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
            onClick={moveButton}
            style={{ position: 'fixed', margin: 0, zIndex: 100 }}
            className="px-8 py-3 md:px-10 md:py-4 text-lg md:text-xl font-bold text-white bg-rose-400 rounded-full shadow-xl hover:shadow-2xl whitespace-nowrap transition-all font-['Poppins'] border-2 border-white/50"
        >
            {getNoText()}
        </motion.button>
    );
}

export default App;