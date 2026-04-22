# ELEVATE STUDIO - MODERN AGENCY WEBSITE PROMPT
## Clean Professional Design with Smooth Animations

---

## PROJECT OVERVIEW

Build a modern, professional SaaS/Agency website for **Elevate Studio** with:
- Clean, minimalist design
- Smooth scroll and hover animations
- Professional typography and spacing
- Mobile-first responsive design
- Modern gradient accents
- Professional UI components

**Brand:** Elevate Studio - Creative Agency  
**Tagline:** "Design • Develop • Inspire"  
**Style:** Modern, Clean, Professional, Minimalist with Smooth Animations

---

## COLOR PALETTE

```
Primary Colors:
- Deep Navy: #0A0E27 (backgrounds, text)
- Cyan: #00D4FF (accents, buttons, highlights)
- Purple: #A855F7 (hover states, emphasis)
- White: #FFFFFF (text, cards)

Secondary:
- Light Gray: #F5F5F5 (section backgrounds)
- Dark Gray: #374151 (borders, secondary text)
- Border: #E5E7EB (light borders)
```

---

## TYPOGRAPHY

```
Headings: Inter, Poppins (Bold, Clean)
- H1: 48-64px, weight 700-800
- H2: 36-48px, weight 700
- H3: 24-32px, weight 600

Body: Inter, Sans-serif
- Body: 16px, weight 400
- Small: 14px, weight 400
- Button: 16px, weight 600

Properties: Clean, Modern, Geometric
```

---

## SECTION 1: NAVIGATION BAR

```
Structure:
- Fixed position, top of page
- Height: 70px
- Background: Semi-transparent dark (rgba(10, 14, 39, 0.95))
- Backdrop blur effect
- Z-index: 50

Components:
1. Logo (Left)
   - Text: "ELEVATE STUDIO"
   - Gradient: Cyan → Purple
   - Size: 28px, weight 700
   - Hover: Subtle glow

2. Menu (Center - Desktop Only)
   - Items: Home | Services | Portfolio | Testimonials | Contact
   - Color: White
   - Font: 14px
   - Hover: Cyan underline (smooth 300ms)
   - Active: Cyan text

3. CTA Button (Right)
   - Text: "Get Started"
   - Background: Gradient (Cyan → Purple)
   - Padding: 10px 24px
   - Border-radius: 6px
   - Hover: Scale 1.05, increase shadow
   - Transition: 300ms smooth

4. Mobile Menu (Hamburger < 768px)
   - Icon: 3 horizontal lines
   - Color: Cyan
   - Animated sidebar slide-in from left
   - Full-screen overlay with menu items
```

---

## SECTION 2: HERO SECTION

```
Height: 100vh or 90vh
Background: Gradient from #0A0E27 → #1A1F3A
Overlay: Subtle gradient overlay

Content Layout:
- Max-width: 1200px
- Centered vertically & horizontally
- Text-align: center

Main Headline:
- Text: "Transform Your Ideas Into Digital Reality"
- Font: 56-72px, weight 800
- Color: White
- Letter-spacing: -0.02em
- Animation: Fade in + slide up (800ms) on load

Subheadline:
- Text: "Premium creative services for modern brands"
- Font: 18-20px, weight 400
- Color: #D1D5DB
- Margin-top: 16px
- Animation: Fade in + slide up (800ms, delay 200ms)

CTA Buttons:
- Button 1: "View Our Work" (Outlined)
  * Border: 2px white
  * Hover: Fill background white, text dark
  * Transition: 300ms

- Button 2: "Get Started" (Filled)
  * Background: Gradient (Cyan → Purple)
  * Hover: Scale 1.05, shadow increase
  * Transition: 300ms

Optional: Decorative Background Elements
- Subtle gradient shapes (no Three.js - keep it clean)
- OR: Animated gradient background (CSS animation)
- OR: Simple animated SVG patterns
- Keep subtle and not distracting

Animations:
- Headline: Fade in from bottom (opacity 0→1, y: 30→0)
- Subheadline: Same with delay
- Buttons: Same with more delay
- Duration: 0.8s each, staggered
```

---

## SECTION 3: SERVICES SECTION

```
Background: White
Padding: 100px 24px
Max-width: 1200px container

Title:
- Text: "Our Services"
- Font: 48px, weight 700
- Text-align: center
- Margin-bottom: 48px

Subtitle:
- Text: "Comprehensive creative solutions"
- Font: 18px, weight 400
- Color: #6B7280
- Text-align: center
- Max-width: 600px
- Margin-bottom: 64px

Services Grid:
- 4 columns (desktop)
- 2 columns (tablet)
- 1 column (mobile)
- Gap: 32px
- Grid-auto-rows: auto

Service Card:
- Background: White
- Border: 1px solid #E5E7EB
- Border-radius: 12px
- Padding: 32px
- Box-shadow: 0 4px 6px rgba(0,0,0,0.05)
- Transition: all 300ms

Hover Effects:
- Border-color: Cyan
- Box-shadow: 0 20px 40px rgba(0, 212, 255, 0.1)
- Transform: translateY(-5px)
- Scale: 1.02x

Card Content:
- Icon: 48px, color Cyan
  * Icons: Video Camera, Palette, Star, Code
  * Background: Light gray circle, hover → cyan
  
- Title: 20px, weight 700, color dark navy
  
- Description: 14px, weight 400, color gray
  * 2-3 lines
  
- "Learn More" link: Cyan, weight 600
  * Arrow icon
  * Hover: Arrow slides right (+8px)

Services:
1. Video Editing - "Expert post-production and cinematic storytelling"
2. Graphic Design - "Custom visual designs that captivate"
3. Branding - "Complete brand identity and guidelines"
4. Web Development - "High-performance modern websites"

Animations:
- On page load: Stagger cards (each with 80ms delay)
- Each card: Fade in + slide up (600ms)
- On hover: Smooth transform + shadow
```

---

## SECTION 4: HOW IT WORKS / PROCESS

```
Background: Light gray (#F9FAFB)
Padding: 100px 24px
Max-width: 1200px

Title: "How We Work"
- 48px, weight 700, centered
- Margin-bottom: 64px

Layout: 4 Step Timeline
- Desktop: Horizontal, 4 columns with connectors
- Mobile: Vertical, 1 column

Step Container:
- Background: White
- Border: 1px #E5E7EB
- Border-radius: 12px
- Padding: 32px
- Text-align: center

Step Content:
- Step number: 48px, weight 700, color cyan
- Title: 20px, weight 700, color dark
- Description: 14px, weight 400, color gray

Connectors (Desktop Only):
- Line between steps: 2px solid cyan
- Animated on scroll: Draw left to right (1.5s)
- Positioned below step numbers

Hover Effects:
- Border-color: Cyan
- Background: Very light cyan tint
- Shadow increase
- Scale: 1.02x

Steps:
1. Discovery - "Understand your vision and goals"
2. Strategy - "Plan and design the solution"
3. Build - "Execute with precision and quality"
4. Launch - "Deploy and provide ongoing support"

Animations:
- Steps: Stagger fade in on scroll
- Connectors: Draw animation
- Each step: Fade in + scale (600ms, 80ms delay)
```

---

## SECTION 5: PORTFOLIO / WORK SHOWCASE

```
Background: White
Padding: 100px 24px
Max-width: 1200px

Title: "Recent Work"
- 48px, weight 700, centered
- Margin-bottom: 64px

Grid:
- 3 columns (desktop)
- 2 columns (tablet)
- 1 column (mobile)
- Gap: 24px
- Auto rows: 300px

Portfolio Card:
- Border-radius: 12px
- Overflow: hidden
- Background: Linear gradient (dark to darker)
- Position: relative

Image Container:
- Height: 100%
- Background-image: Cover
- Transition: transform 400ms

Overlay (appears on hover):
- Position: absolute, inset 0
- Background: rgba(0, 0, 0, 0.7)
- Opacity: 0 → 1 on hover (300ms)
- Display: flex, flex-direction: column
- Justify-content: center, align-items: center

Overlay Content:
- Category: 12px, weight 600, color cyan
  * Uppercase, letter-spacing 1px
  * Opacity: 0 → 1, scale 0.9 → 1
  
- Project Title: 24px, weight 700, color white
  * Opacity: 0 → 1
  * Scale: 0.9 → 1
  
- Project Description: 14px, color light gray
  * Opacity: 0 → 1
  * Scale: 0.9 → 1
  
- "View Case" Button: 
  * Background: Cyan
  * Padding: 10px 24px
  * Border-radius: 6px
  * Color: Dark text
  * Margin-top: 16px
  * Opacity: 0 → 1
  * Scale: 0.8 → 1

Image Hover:
- Scale: 1 → 1.1x (400ms)

Animations:
- Card entrance: Stagger 80ms delay per card
- Each card: Fade in + scale (600ms)
- On hover: Smooth image zoom + overlay fade
- Overlay content: Staggered fade in (50ms delays)

Sample Projects:
1. "Luxury Brand Campaign" - Video Editing
2. "Tech Startup Identity" - Branding
3. "E-commerce Platform" - Web Development
4. "Social Media Content" - Graphic Design
5. "Product Launch Video" - Video Editing
6. "Brand Refresh" - Branding
```

---

## SECTION 6: TESTIMONIALS

```
Background: Gradient (light gray to white)
Padding: 100px 24px
Max-width: 1200px

Title: "What Clients Say"
- 48px, weight 700, centered
- Margin-bottom: 64px

Testimonials Grid:
- 3 columns (desktop)
- 1 column (mobile)
- Gap: 24px

Testimonial Card:
- Background: White
- Border: 1px #E5E7EB
- Border-left: 4px Cyan
- Border-radius: 12px
- Padding: 32px
- Box-shadow: 0 4px 6px rgba(0,0,0,0.05)

Card Content:
- Quote: 16px, italic, weight 500, color dark
  * Line-height: 1.8
  * Margin-bottom: 24px
  
- Client Info Row: Display flex, gap 12px, margin-top 24px
  * Avatar: 48px circle, gradient bg
  * Details:
    - Name: 16px, weight 700, dark
    - Title: 12px, weight 500, gray
    - Company: 12px, gray
    
- Stars: 5 stars, gold color (#FBBF24)
  * Positioned after name
  * Font-size: 16px

Hover Effects:
- Border-color: Cyan
- Background: Very light cyan
- Box-shadow: Increase
- Scale: 1.02x

Animations:
- Cards: Stagger fade in on scroll
- Each card: Fade in + slide up (600ms, 80ms delay)
- On hover: Smooth shadow and transform

Sample Testimonials:
1. Quote: "Elevate Studio transformed our brand vision into reality. Outstanding work!"
   Client: Sarah Chen, Creative Director
   
2. Quote: "Professional, creative, and exceeded expectations. Highly recommended!"
   Client: Marcus Johnson, Founder
   
3. Quote: "The team understood our needs perfectly and delivered excellence."
   Client: Emma Rodriguez, Marketing Manager
```

---

## SECTION 7: CONTACT / CTA SECTION

```
Background: Gradient (dark navy to darker)
Padding: 100px 24px
Max-width: 1200px
Text-align: center
Color: White

Title: "Ready to Start Your Project?"
- 48px, weight 700, white
- Margin-bottom: 16px

Subtitle: "Let's bring your creative vision to life"
- 18px, weight 400, light gray
- Max-width: 600px, centered
- Margin-bottom: 48px

CTA Buttons:
- Layout: flex, justify-center, gap 16px
- Mobile: Stack vertically

Button 1: "Schedule a Call" (Outlined)
- Border: 2px white
- Color: White
- Hover: Fill white, text dark
- Padding: 14px 32px
- Transition: 300ms

Button 2: "Send a Message" (Filled)
- Background: Gradient (Cyan → Purple)
- Color: White
- Hover: Scale 1.05, shadow increase
- Padding: 14px 32px
- Transition: 300ms

Animations:
- Title: Fade in + slide up (800ms)
- Subtitle: Fade in + slide up (800ms, delay 200ms)
- Buttons: Fade in + slide up (800ms, delay 400ms)
```

---

## SECTION 8: FOOTER

```
Background: Dark navy (#0A0E27)
Padding: 60px 24px
Border-top: 1px solid rgba(255, 255, 255, 0.1)

Layout: 4 Columns (responsive to 1 column on mobile)
Gap: 48px

Column 1: Logo & Description
- Logo: "ELEVATE STUDIO" (gradient text)
- Description: "Premium creative services" (14px, gray)
- Social Icons: 5 icons (LinkedIn, Instagram, Twitter, Dribbble, GitHub)
  * Size: 32px
  * Background: rgba(255,255,255,0.1)
  * Border-radius: 6px
  * Hover: Background cyan, transition 300ms

Column 2: Services
- Title: "Services" (16px, weight 700, white)
- Links: Video Editing, Graphic Design, Branding, Web Development
  * 14px, weight 400, gray
  * Hover: Color cyan, transition 300ms
  * Margin-bottom: 12px

Column 3: Company
- Title: "Company" (16px, weight 700, white)
- Links: About, Portfolio, Process, Blog, Contact
  * Same styling as Column 2

Column 4: Contact
- Title: "Contact" (16px, weight 700, white)
- Email: hello@elevatestudio.com (14px, gray)
  * Hover: Color cyan
- Phone: +1 (555) 123-4567 (14px, gray)
  * Hover: Color cyan
- Address: City, Country (14px, gray)

Bottom Section:
- Border-top: 1px rgba(255,255,255,0.1)
- Padding-top: 32px
- Display: flex, justify-content: space-between
- Flex-wrap: wrap, gap 16px

Left: Copyright text (12px, gray)
Right: Privacy Policy | Terms | Cookie Policy (12px, gray links)
  * Hover: Color cyan, transition 300ms
```

---

## ANIMATIONS & INTERACTIONS

### Scroll Animations:
```
Fade In Up:
- Initial: opacity 0, translateY(30px)
- Final: opacity 1, translateY(0)
- Duration: 600ms
- Easing: cubic-bezier(0.4, 0, 0.2, 1)
- Trigger: On scroll into viewport

Stagger Animation:
- Each element: 80ms delay
- Applied to: Cards, list items
- Creates cascading effect
```

### Hover Animations:
```
Smooth Scale:
- Scale: 1 → 1.02x or 1.05x
- Duration: 300ms
- Easing: ease-out

Shadow Increase:
- Box-shadow: Light → Heavy
- Duration: 300ms
- Creates depth effect

Color Transitions:
- Border-color: Gray → Cyan
- Text-color: Gray → Cyan
- Background: Transparent → Light tint
- Duration: 300ms
```

### Button Animations:
```
On Hover:
- Scale: 1 → 1.05x
- Shadow: Increase
- Brightness: Increase
- Duration: 300ms

On Click/Active:
- Scale: 1 → 0.98x (brief)
- Provides tactile feedback
```

### Link Hover:
```
Underline Animation:
- Width: 0% → 100%
- Direction: Left to right
- Duration: 300ms
- Color: Cyan
- Position: Bottom
```

---

## RESPONSIVE DESIGN

### Mobile (< 640px):
```
- Single column layouts
- Hamburger navigation
- Reduced padding (16px)
- Reduced font sizes (-2px)
- Touch-friendly buttons (44px minimum height)
- Simplified animations on low-end devices
- Stack cards vertically
```

### Tablet (640px - 1023px):
```
- 2 column layouts
- Desktop navigation
- Medium padding (24px)
- Most animations active
- Balanced spacing
```

### Desktop (1024px+):
```
- 3-4 column layouts
- Full navigation
- Full padding (32px+)
- All animations active
- Advanced hover effects
- Optimized spacing
```

---

## FORM (If Needed)

```
Contact Form Sections:
- Name input (required)
- Email input (required)
- Message textarea (required)
- Service type select (required)

Styling:
- Input background: Light gray (#F3F4F6)
- Border: 1px #E5E7EB
- Border-radius: 6px
- Padding: 12px 16px
- Focus: Border cyan, background white

Validation:
- Required field indicator (red *)
- Error messages (red text below field)
- Success message (green, on submit)

Button:
- Full width
- Background: Gradient (Cyan → Purple)
- Height: 48px
- Font: 16px, weight 600
- Hover: Scale 1.02, shadow increase
- Loading: Show spinner, disable button
```

---

## PERFORMANCE OPTIMIZATIONS

```
Images:
- Lazy loading (loading="lazy")
- Responsive images (srcset)
- Optimized formats (WebP with fallback)
- Proper aspect ratios

CSS/JS:
- Minify in production
- Code splitting
- Critical CSS inlined
- JavaScript deferred

Animations:
- Use transform and opacity (GPU accelerated)
- Avoid animating width/height
- Debounce scroll events
- Reduce motion on mobile

Caching:
- Browser cache headers
- CDN caching
- Service worker (optional)

Target Metrics:
- Lighthouse: 90+ (all categories)
- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1
```

---

## ACCESSIBILITY (WCAG 2.1 AA)

```
Color Contrast:
- Text: 4.5:1 ratio
- Large text: 3:1 ratio
- UI components: 3:1 ratio

Semantic HTML:
- Proper heading hierarchy (H1 → H2 → H3)
- Meaningful link text
- Form labels for inputs
- Alt text for images

Keyboard Navigation:
- Tab through interactive elements
- Focus indicators visible (2px ring)
- Escape closes modals/menus
- Enter activates buttons

ARIA Labels:
- aria-label on icon buttons
- aria-describedby for error messages
- role attributes where needed

Focus Management:
- Visible focus outline: 2px cyan ring
- Focus trap in modals
- Skip to content link
```

---

## COMPONENTS TO BUILD

React Components Needed:
```
Layout:
- Navigation.jsx
- Footer.jsx

Sections:
- Hero.jsx
- Services.jsx
- Process.jsx (How it Works)
- Portfolio.jsx
- Testimonials.jsx
- CTA.jsx (Contact section)

Reusable:
- Button.jsx (primary, secondary, sizes)
- Card.jsx (service, portfolio, testimonial)
- Section.jsx (with padding, max-width)

Hooks:
- useScrollAnimation (detect when in viewport)
- useHoverAnimation (handle hover states)
- useFormValidation (form handling)

Utils:
- constants.js (colors, sizes, animations)
- animations.js (Framer Motion variants)
- api.js (form submission)
```

---

## TECH STACK

**Frontend:**
- React.js (UI framework)
- Tailwind CSS (styling)
- Framer Motion (animations)
- Vite (build tool)

**Animations:**
- Framer Motion for scroll effects
- CSS transitions for simple effects
- No Three.js (keep it simple and clean)

**Optional Backend:**
- Node.js/Express OR Django
- For form submissions and emails

**Deployment:**
- Vercel (frontend)
- Railway/Render (backend if needed)

---

## SETUP COMMANDS

```bash
# Create project
npm create vite@latest elevate-studio -- --template react
cd elevate-studio

# Install dependencies
npm install tailwindcss postcss autoprefixer framer-motion axios react-router-dom

# Initialize Tailwind
npx tailwindcss init -p

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## FINAL NOTES

This is a **clean, professional, modern agency website** with:

✅ Minimalist design aesthetic
✅ Smooth scroll and hover animations
✅ Professional typography and spacing
✅ Mobile-first responsive design
✅ Modern gradient accents
✅ High performance
✅ Accessibility compliant
✅ Easy to customize

**Key Differences from Complex Designs:**
- No heavy 3D graphics (Three.js removed)
- Clean, simple layouts
- Smooth transitions over complex animations
- Professional over trendy
- Focus on readability and user experience
- Optimized performance

This design will work great with Antigravity, Claude, ChatGPT, or any AI code generator.

Simply copy this prompt and request:
"Generate a complete React website following this specification with Tailwind CSS and Framer Motion animations."

---

**Ready to build something modern and professional! 🚀**
