"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Rooms",
          id: "rooms",
        },
        {
          name: "Dining",
          id: "dining",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Hotel Leela Palace"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Comfortable Stay in Dhemaji — Just Minutes from the Railway Station"
      description="Clean rooms, friendly service, and convenient location on NH-15. Your home away from home."
      testimonials={[
        {
          name: "Amit Sharma",
          handle: "@traveler",
          testimonial: "Excellent service and very clean rooms. Proximity to station is a plus.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/receptionist-elegant-suit-work-hours-with-customer_23-2149714436.jpg",
        },
        {
          name: "Priya Das",
          handle: "@guest",
          testimonial: "Very comfortable stay. Highly recommended for families.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/receptionists-elegant-suits-work-hours_23-2149714402.jpg",
        },
        {
          name: "Rahul Verma",
          handle: "@business",
          testimonial: "Quick check-in and friendly staff. Perfect for work trips.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/female-receptionist-elegant-suit-work-hours_23-2149714384.jpg",
        },
        {
          name: "Sunita Gogoi",
          handle: "@local",
          testimonial: "A reliable hotel in Dhemaji. Staff is very helpful.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-doing-his-job_23-2148968959.jpg",
        },
        {
          name: "Vikram Singh",
          handle: "@tourist",
          testimonial: "Great value for money. Rooms are spacious and tidy.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/people-international-conference-hotel-having-opportunities-build-relations-corporations-businessmen-forging-connections-development-future-collaborations_482257-68041.jpg",
        },
      ]}
      buttons={[
        {
          text: "Call Now",
          href: "tel:+918812023812",
        },
        {
          text: "Book a Room",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/luxury-villa-with-infinity-pool-sunset-coastal-view_23-2151986080.jpg?_wi=1"
      imageAlt="Hotel Leela Palace Dhemaji Exterior"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-young-caucasian-female-with-long-blonde-hair-nice-face-bright-earrings-white-suit_132075-9619.jpg",
          alt: "Guest 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/receptionist-elegant-suit-work-hours-with-customer_23-2149714436.jpg",
          alt: "Guest 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/luxury-villa-with-infinity-pool-sunset-coastal-view_23-2151986080.jpg",
          alt: "Guest 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/people-international-conference-hotel-having-opportunities-build-relations-corporations-businessmen-forging-connections-development-future-collaborations_482257-68041.jpg",
          alt: "Guest 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-doing-his-job_23-2148968959.jpg",
          alt: "Guest 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "24/7 Reception",
        },
        {
          type: "text",
          text: "Complimentary Breakfast",
        },
        {
          type: "text",
          text: "Secure Parking",
        },
        {
          type: "text",
          text: "Near NH-15",
        },
        {
          type: "text",
          text: "Free Wi-Fi",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Hospitality in the Heart of Dhemaji"
      description={[
        "Located just 2 km from Dhemaji Railway Station on NH-15, Hotel Leela Palace offers a peaceful retreat for every traveler.",
        "Our commitment is to provide a clean, secure, and welcoming environment for both short stays and longer visits.",
      ]}
    />
  </div>

  <div id="amenities" data-section="amenities">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          label: "Convenience",
          title: "24/7 Service & Parking",
          items: [
            "Free secure parking",
            "Around-the-clock front desk",
            "Swift check-in/out",
          ],
        },
        {
          id: "2",
          label: "Hospitality",
          title: "Guest Comfort",
          items: [
            "Prompt room service",
            "Housekeeping",
            "Laundry assistance",
          ],
        },
        {
          id: "3",
          label: "Dining",
          title: "In-House Dining",
          items: [
            "Local Assamese cuisine",
            "Indian favorites",
            "Homely breakfast options",
          ],
        },
      ]}
      title="Everything You Need for a Relaxing Stay"
      description="We prioritize your comfort with a range of essential amenities designed for both business and leisure travelers."
    />
  </div>

  <div id="rooms" data-section="rooms">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "ac-std",
          brand: "Standard",
          name: "AC Deluxe Room",
          price: "₹1,800/night",
          rating: 4,
          reviewCount: "48",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxury-comfortable-white-pillow-blanket-decoration-interior-bedroom_74190-12596.jpg?_wi=1",
        },
        {
          id: "non-ac-std",
          brand: "Standard",
          name: "Non-AC Room",
          price: "₹1,200/night",
          rating: 4,
          reviewCount: "32",
          imageSrc: "http://img.b2bpic.net/free-photo/creative-fengshui-practice-bedroom-arrangement_23-2149135755.jpg?_wi=1",
        },
        {
          id: "ac-exec",
          brand: "Premium",
          name: "AC Executive Room",
          price: "₹2,500/night",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/white-pillow-bed_74190-4628.jpg",
        },
        {
          id: "ac-fam",
          brand: "Premium",
          name: "AC Family Suite",
          price: "₹3,200/night",
          rating: 5,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/white-orchid-living-romm_268835-3707.jpg",
        },
        {
          id: "ac-basic",
          brand: "Value",
          name: "AC Standard Room",
          price: "₹1,500/night",
          rating: 4,
          reviewCount: "25",
          imageSrc: "http://img.b2bpic.net/free-photo/hotel-white-home-lamp-cushion_1203-5183.jpg",
        },
        {
          id: "non-ac-basic",
          brand: "Value",
          name: "Non-AC Basic Room",
          price: "₹900/night",
          rating: 3,
          reviewCount: "55",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-bedroom-interior-with-rich-furniture-scenic-view-from-walkout-deck_1258-111483.jpg",
        },
      ]}
      title="Our Accommodations"
      description="Choose from a variety of clean and well-maintained rooms, tailored to suit your budget and preferences."
    />
  </div>

  <div id="dining" data-section="dining">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      plans={[
        {
          id: "breakfast",
          title: "Breakfast",
          price: "₹150",
          period: "daily",
          features: [
            "Fresh tea/coffee",
            "Local breakfast",
            "Eggs/Toast",
          ],
          button: {
            text: "Inquire",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/crispy-fried-meat-slices-served-with-vegetable-salad_140725-6607.jpg?_wi=1",
        },
        {
          id: "lunch",
          title: "Lunch",
          price: "₹250",
          period: "daily",
          features: [
            "Assamese thali",
            "Rice/Dal/Veg",
            "Freshly prepared",
          ],
          button: {
            text: "Inquire",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/pre-prepared-food-showcasing-ready-eat-delicious-meals-go_23-2151246083.jpg",
        },
        {
          id: "dinner",
          title: "Dinner",
          price: "₹300",
          period: "daily",
          features: [
            "Chef special dishes",
            "Indian menu",
            "Healthy options",
          ],
          button: {
            text: "Inquire",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/chicken-sauce-with-rice-beans_140725-6082.jpg",
        },
      ]}
      title="Taste the Local Flavors"
      description="Enjoy fresh, home-cooked meals without leaving the hotel. Our kitchen uses fresh ingredients to provide a comfortable dining experience."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Hotel Leela Palace by the Numbers"
      tag="Our Growth"
      metrics={[
        {
          id: "1",
          value: "1000+",
          description: "Happy Guests Served",
        },
        {
          id: "2",
          value: "24/7",
          description: "Front Desk Support",
        },
        {
          id: "3",
          value: "2km",
          description: "From Railway Station",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Amit Sharma",
          role: "Traveler",
          company: "Dhemaji",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-barista-standing-inside-coffee-counter_93675-135319.jpg",
          imageAlt: "hotel lobby reception clean modern",
        },
        {
          id: "2",
          name: "Priya Das",
          role: "Family Guest",
          company: "Assam",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-villa-with-infinity-pool-sunset-coastal-view_23-2151986080.jpg?_wi=2",
          imageAlt: "hotel lobby reception clean modern",
        },
        {
          id: "3",
          name: "Rahul Verma",
          role: "Business",
          company: "Guwahati",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxury-comfortable-white-pillow-blanket-decoration-interior-bedroom_74190-12596.jpg?_wi=2",
          imageAlt: "hotel lobby reception clean modern",
        },
        {
          id: "4",
          name: "Sunita Gogoi",
          role: "Tourist",
          company: "Dhemaji",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/creative-fengshui-practice-bedroom-arrangement_23-2149135755.jpg?_wi=2",
          imageAlt: "hotel lobby reception clean modern",
        },
        {
          id: "5",
          name: "Vikram Singh",
          role: "Visitor",
          company: "Delhi",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/crispy-fried-meat-slices-served-with-vegetable-salad_140725-6607.jpg?_wi=2",
          imageAlt: "hotel lobby reception clean modern",
        },
      ]}
      kpiItems={[
        {
          value: "3.8/5",
          label: "Overall Rating",
        },
        {
          value: "100%",
          label: "Clean Rooms",
        },
        {
          value: "2km",
          label: "From Station",
        },
      ]}
      title="What Our Guests Say"
      description="We are proud of the hospitality we provide to all our visitors in Dhemaji."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Inquire or Book Your Stay"
      description="Get in touch for room bookings, inquiries, or any special requests. We are here to help."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Full Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone Number",
          required: true,
        },
        {
          name: "checkin",
          type: "date",
          placeholder: "Check-in Date",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Any special requirements?",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/business-morning-asian-business-woman-office-having-morning-coffee_259150-58502.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Hotel Leela Palace"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Rooms",
              href: "#rooms",
            },
            {
              label: "Dining",
              href: "#dining",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "+91 88120 23812",
              href: "tel:+918812023812",
            },
            {
              label: "+91 91010 52362",
              href: "tel:+919101052362",
            },
            {
              label: "NH-15, Dhemaji, Assam",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Hotel Leela Palace. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
