import { useEffect, useState } from "react";
import styles from './home.module.css';

function Home() {
    const images = [
        '/Asset/Image_1.jpg',
        'Asset/Image_2.jpg',
        '/Asset/Image_3.jpg',
        'Asset/Image_4.jpg',
        'Asset/Image_5.jpg',
    ];
    const [image, setImage] = useState(images);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        setTimeout(() => {
            nextSlide();
        }, 2000)
    })

    const nextSlide = () => {
        setCurrentIndex((currentIndex + 1) % images.length)
    }

    const prevSlide = () => {
        setCurrentIndex((currentIndex - 1 + images.length) % images.length)
    }

    return (
        <div className={styles.sliderContainer}>
            <div className={styles.slider}>
                {image.map((items, index) => (
                    <div className={`${styles.slide} ${index === currentIndex ? styles.active : ""}`}>
                        <img key={index} src={items} className={styles.image} />
                    </div>
                ))}
                </div>
                <button className={styles.prev} onClick={prevSlide}>&#10094;</button>
                <button className={styles.next} onClick={nextSlide}>&#10095;</button>
            
        </div>
    )
}

export default Home;