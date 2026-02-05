import Bar from "./Bar";
import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from "../components/AboutSection";
import CourseSection from "../components/CourseSection";
import Achievements from "../components/Achievments";
import Footer from "../components/Footer";


function Home() {
    return (
        <div>
            <Bar/>
           <HeroSection/>
           <AboutSection/>
           <CourseSection/>
           <Achievements/>
           <Footer/>
        </div>
    );
}
export default Home