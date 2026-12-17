# Khetlink Fresh Connect 

Master Prompt

1. Product Overview

Product Name: Khetlink

Tagline: From Farm to City, Fresh & Fair

Target Audience:

Rural Indian farmers and farmer groups

Urban households seeking fresh produce

Small retailers, apartments, gated communities

Delivery partners and logistics coordinators

Problem it Solves:
Khetlink helps rural farmers sell directly to urban consumers without middlemen. It improves farmer income, provides fresher produce to buyers, enables trusted quality verification, and simplifies order collection through WhatsApp groups with built-in logistics support.

2. Core Features (MVP Focused)

Farmer Onboarding & Product Listings
Farmers can register, create profiles, add produce, prices, quantity, harvest date, and availability.

Urban Buyer Ordering System
Consumers can browse produce, place bulk or individual orders, and join locality-based WhatsApp groups for updates.

WhatsApp Group Integration Workflow
Generate shareable WhatsApp group links for neighborhoods, order notifications, dispatch alerts, and delivery updates.

Quality Verification Module
Each product batch includes quality status, freshness rating, images, and verification badge.

Logistics Dashboard
Track pickups, delivery routes, pending shipments, and completed deliveries.

3. Pages Required

Landing Page

Hero section with headline: “Fresh Produce Direct from Indian Farmers”

CTA buttons: “Join as Farmer” and “Order Fresh Produce”

How It Works section (3 steps)

Benefits for Farmers and Buyers

Testimonials

FAQ section

Footer with contact and links

Login / Signup Page

Separate user flows for:

Farmer

Buyer

Delivery Partner

Admin

Dashboard

Farmer Dashboard

Add/Edit produce listings

View incoming orders

Earnings summary

Delivery status

Buyer Dashboard

Browse products

Order history

Delivery tracking

Saved addresses

Admin Dashboard

Verify farmers

Approve quality checks

Manage orders

Monitor logistics metrics

4. UI/UX Design Instructions

Use modern SaaS style with premium clean visuals

Minimal, responsive layout optimized for mobile-first users

Use rounded cards, soft shadows, spacious padding

Primary colors inspired by agriculture: green, white, earthy orange

Include dark mode toggle

Use clean icons and illustrations related to farming/logistics

Smooth transitions and hover effects

Hero Section Description

Large bold headline with supporting text, CTA buttons, farmer marketplace illustration, fresh vegetables/fruits imagery, and trust badges like “Verified Farms” and “Same-Day Delivery”.

5. Functional Requirements

Signup Form Fields

Farmer Signup

Full Name

Mobile Number

Village / District / State

Farm Type

Crops Grown

Password

Buyer Signup

Full Name

Mobile Number

Email

City

Address

Password

Delivery Partner Signup

Name

Mobile Number

Vehicle Type

City

Password

Dashboard Functionality

Farmer

Add produce with image, quantity, price/kg

Accept or reject orders

Track earnings

Buyer

Add to cart

Place order

Track delivery

Reorder previous items

Admin

Manage users

View analytics cards

Approve quality verification

Manage delivery requests

Data Handling

Use placeholder backend integration with Supabase. Store:

User profiles

Produce listings

Orders

Delivery status

Payments

Verification records

6. Tech Stack

React with Vite

Tailwind CSS

React Router

Zustand or Context API for state management

Placeholder Supabase integration for auth + database

Recharts for analytics dashboard

7. Output Instructions

Build a fully working frontend prototype

Responsive on mobile, tablet, desktop

Clean reusable component structure

Organized folder structure (components, pages, hooks, utils)

Use mock data where backend is pending

Include dark mode support

Ready for deployment

Professional production-quality UI

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://khet-fresh-link.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3a7f2de2-9cc4-454a-b2dd-b40e78964e98).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
