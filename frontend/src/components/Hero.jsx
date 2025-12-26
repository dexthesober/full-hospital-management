import React from "react";

const Hero = ({ title, imageUrl }) => {
    return (
        <>
            <div className="hero container">
                <div className="banner">
                    <h1>{title}</h1>
                    <p>
                        welcome to Happy Medical Institute,Lorem ipsum dolor,
                        sit amet consectetur adipisicing elit. Velit cupiditate
                        enim, et consequatur laudantium molestias tempora natus
                        mollitia itaque impedit, optio voluptatum quo voluptas
                        unde sed quod ut doloremque iste.
                    </p>
                </div>
                <div className="banner">
                    <img src={imageUrl} alt="hero" className="animated-image" />
                    <span>
                        <img src="/Vector.png" alt="vector" />
                    </span>
                </div>
            </div>
        </>
    );
};

export default Hero;
