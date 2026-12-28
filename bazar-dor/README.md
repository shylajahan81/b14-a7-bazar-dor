# BazarDor 

 Project Overview
**BazarDor** is a comprehensive and modern dynamic web application built to streamline the process of tracking daily market prices for essential commodities in Bangladesh. In a market where prices fluctuate frequently, BazarDor acts as a reliable digital companion for everyday consumers, providing transparent insights into essential food items such as rice, lentils, edible oil, spices, vegetables, and fish & meat. The platform features an intuitive, responsive user interface designed to deliver seamless navigation and real-time price change analytics.



Tech Stack & Architecture
BazarDor is engineered using industry-standard modern web technologies to ensure high performance, scalability, and security:

Frontend Framework: [Next.js](https://nextjs.org/) (App Router architecture for server-side rendering and dynamic routing)

Styling & UI: [Tailwind CSS](https://tailwindcss.com/) for a clean, responsive, and mobile-first design

Programming Language: TypeScript / JavaScript for robust type safety and clean code maintenance
Authentication: [BetterAuth](https://better-auth.com/) for secure user management, session handling, and profile updates

---

 Key Features of BazarDor
1. Dynamic Category Browsing & Routing:
   Utilizes Next.js dynamic routes (`/category/[slug]`) to effortlessly manage and display diverse product inventories—ranging from rice and lentils to oil and meat—ensuring optimal loading speeds and clean URL structures.

2. Advanced Numeric Sorting System:
   Features a customized sorting dropdown ("সাজান") equipped with chevron indicators that allows users to sort product prices from **low to high** and high to low. The system is intelligently programmed to process and sort Bengali numerals accurately based on their true numeric values rather than standard string comparison.

3. Real-Time Price Analytics & Indicators:
   Every product card displays up-to-date pricing with dedicated visual status badges (upward/downward trends accompanied by percentage variations) to highlight daily market shifts at a glance.
4. Secure Authentication & Session Management:
   Integrated with BetterAuth to provide robust sign-in, sign-up, and secure session management, protecting user data and ensuring authorized access across the platform.

5. Interactive User Profile & Information Update:
   Includes a dedicated user profile route where users can seamlessly view and update their personal account information (such as changing their display name) following secure authentication patterns.



 