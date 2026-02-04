import cyberBg from "@/assets/cyber-bg.png";

const GlobalBackground = () => {
    return (
        <div className="fixed inset-0 z-[-10] overflow-hidden pointer-events-none bg-background select-none">
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                    src={cyberBg}
                    alt=""
                    className="w-full h-full object-cover opacity-60 animate-breathe"
                    loading="eager"
                />
            </div>
            {/* Gradient overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/40 to-background/90" />
        </div>
    );
};

export default GlobalBackground;
