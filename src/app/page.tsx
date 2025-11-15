"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardCorners from '@/components/sections/hero/HeroBillboardCorners';
import TagAbout from '@/components/sections/about/TagAbout';
import FeatureCardFour from '@/components/sections/feature/FeatureCardFour';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Star, BookOpen, Trophy, MessageSquare, Award, Users, Heart } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
      contentWidth="small"
      sizing="medium"
      background="circleGradient"
      cardStyle="solid-bordered"
      primaryButtonStyle="flat"
      secondaryButtonStyle="minimal"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "About", id: "about" },
            { name: "Academics", id: "feature" },
            { name: "Athletics", id: "product" },
            { name: "Testimonials", id: "testimonial" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Valerio Noya"
          button={{
            text: "Get in Touch",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCorners
          title="Student. Athlete. Future Leader."
          description="Meet Valerio Noya - a junior at Torrey Pines High School who excels both in the classroom and in the pool. Born in Rio de Janeiro, raised in Rome, now making waves in San Diego."
          tag="Portfolio"
          tagIcon={Star}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224788376-dg3pgexl.jpg",
              imageAlt: "Valerio Noya portrait"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224789133-8ygove2h.jpg",
              imageAlt: "Water polo action shot"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224789976-cn6ctjir.jpg",
              imageAlt: "Torrey Pines High School"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224790657-dap8epwz.jpg",
              imageAlt: "Student athlete lifestyle"
            }
          ]}
          buttons={[
            {
              text: "View My Story",
              href: "about"
            },
            {
              text: "Contact Me",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TagAbout
          tag="My Journey"
          description="Born in the vibrant city of Rio de Janeiro, Brazil, I spent most of my formative years in Rome, Italy, where I developed a love for both academics and athletics. Now as a junior at Torrey Pines High School in San Diego, California, I continue to pursue excellence in the classroom while dominating in the pool as a water polo prodigy. My multicultural background has shaped me into a well-rounded individual ready to take on any challenge."
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardFour
          title="Academic Excellence"
          description="Balancing rigorous coursework with athletic commitments while maintaining top performance"
          tag="Academics"
          tagIcon={BookOpen}
          textboxLayout="default"
          animationType="slide-up"
          features={[
            {
              title: "Honor Roll Student",
              description: "Consistently maintaining high GPA while managing demanding water polo training schedule and competition commitments",
              icon: Award
            },
            {
              title: "Leadership Activities",
              description: "Active in student government and various school organizations, developing leadership skills that translate to team captain responsibilities",
              icon: Users
            },
            {
              title: "Community Service",
              description: "Dedicated to giving back to the San Diego community through volunteer work and mentoring younger students and athletes",
              icon: Heart
            }
          ]}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardTwo
          title="Athletic Achievements"
          description="Water polo excellence and competitive success at the highest high school level"
          tag="Athletics"
          tagIcon={Trophy}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "1",
              brand: "Water Polo",
              name: "Varsity Team Captain",
              price: "All-League",
              rating: 5,
              reviewCount: "Team",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224794550-rwgtnmw5.jpg",
              imageAlt: "Water polo game action"
            },
            {
              id: "2",
              brand: "Competition",
              name: "Regional Championships",
              price: "Finalist",
              rating: 5,
              reviewCount: "2024",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224795368-58uxtfrw.jpg",
              imageAlt: "Team captain leadership"
            },
            {
              id: "3",
              brand: "Training",
              name: "Elite Development",
              price: "Program",
              rating: 5,
              reviewCount: "Member",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224796114-686xvys4.jpg",
              imageAlt: "Athletic training session"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="What Others Say"
          description="Testimonials from coaches, teachers, and teammates who have witnessed Valerio's dedication"
          tag="Testimonials"
          tagIcon={MessageSquare}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Coach Martinez",
              role: "Water Polo Coach",
              company: "Torrey Pines High School",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224796888-ec2ar2x1.jpg",
              imageAlt: "Coach Martinez portrait"
            },
            {
              id: "2",
              name: "Mrs. Anderson",
              role: "AP History Teacher",
              company: "Torrey Pines High School",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224797567-s6kzko4s.jpg",
              imageAlt: "Mrs. Anderson portrait"
            },
            {
              id: "3",
              name: "Jake Thompson",
              role: "Team Co-Captain",
              company: "Water Polo Team",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224798288-56ckt2ln.jpg",
              imageAlt: "Jake Thompson portrait"
            },
            {
              id: "4",
              name: "Ms. Rodriguez",
              role: "Guidance Counselor",
              company: "Torrey Pines High School",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224798874-j2r2ptid.jpg",
              imageAlt: "Ms. Rodriguez portrait"
            },
            {
              id: "5",
              name: "Maria Noya",
              role: "Mother",
              company: "Family",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224799369-hgef9toh.jpg",
              imageAlt: "Maria Noya portrait"
            },
            {
              id: "6",
              name: "Principal Johnson",
              role: "School Principal",
              company: "Torrey Pines High School",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763224800280-elcgr461.jpg",
              imageAlt: "Principal Johnson portrait"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Get In Touch"
          description="Interested in learning more about my journey or discussing opportunities? I'd love to hear from you."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Your Email",
              required: true
            },
            {
              name: "subject",
              type: "text",
              placeholder: "Subject",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Your message...",
            rows: 5,
            required: true
          }}
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Navigation",
              items: [
                { label: "About", href: "about" },
                { label: "Academics", href: "feature" },
                { label: "Athletics", href: "product" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Connect",
              items: [
                { label: "Email", href: "mailto:valerio.noya@email.com" },
                { label: "LinkedIn", href: "https://linkedin.com/in/valerionoya" },
                { label: "Instagram", href: "https://instagram.com/valerionoya" }
              ]
            }
          ]}
          logoText="Valerio Noya"
          copyrightText="© 2024 Valerio Noya. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}