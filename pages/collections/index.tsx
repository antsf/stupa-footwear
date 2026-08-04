import React from 'react';
import Navbar from '../../components/organism/Navbar';
import Collections from '../../components/organism/Collections';
import Brand from '../../components/molecules/Brand';
import Chat from '../../components/molecules/Chat';
import Feature from '../../components/organism/Feature';
import Testimonial from '../../components/organism/Testimonial';
import ToTop from '../../components/molecules/ToTop';
import Footer from '../../components/organism/Footer';

export default function index() {
  return (
        <>
            <Navbar />
            <main>
                <Brand />
                <Collections />
                <Chat />
                <Feature />
                <Testimonial />
                <ToTop />
            </main>
            <Footer />
        </>
  );
}
