# ELEVATE STUDIO - COMPLETE PRODUCTION PROMPT FOR ANTIGRAVITY

## PROJECT OVERVIEW

Build a stunning, modern website for **Elevate Studio**, a premium creative service-based agency. The website showcases the brand as a visionary creative partner using the provided brand identity with gradient aesthetics, flowing wave animations, and premium typography.

**Brand Tagline**: "Design • Develop • Inspire"
**Target Audience**: Creators, Startups, Small to Medium Businesses
**Design Philosophy**: Modern, Bold, Premium, Creative, Forward-thinking

---

## PART 1: DESIGN SYSTEM & COLOR PALETTE

### Primary Colors (From Logo)
```
Gradient: Cyan → Blue → Purple
- Cyan: #00D4FF (accent, highlights, CTAs)
- Electric Blue: #0066FF (primary accent)
- Deep Blue: #0052CC (secondary accent)
- Purple: #A855F7 (gradient end, emphasis)

Background:
- Deep Navy/Charcoal: #0A0E27 (primary background)
- Dark Slate: #1A1F3A (secondary background)
- Almost Black: #0F1421 (footer/darker sections)

Text:
- White: #FFFFFF (primary text on dark)
- Light Gray: #F5F5F5 (secondary text on dark)
- Dark Navy: #1A1F3A (text on light backgrounds)

Borders & Accents:
- Soft Cyan: #00D4FF with opacity
- Border Gray: #E5E7EB (light background sections)
- Border Dark: #374151 (dark background sections)
```

### Typography System
```
Font Stack: Inter, Poppins, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

Headlines:
- H1: 48-72px, Weight 700-800, Line-height 1.1
- H2: 36-48px, Weight 700, Line-height 1.2
- H3: 24-32px, Weight 600, Line-height 1.3

Body:
- Body Text: 16px, Weight 400, Line-height 1.6
- Small Text: 14px, Weight 400, Line-height 1.5
- Button Text: 16px, Weight 600, Line-height 1

Characteristics:
- Clean, modern, geometric letterforms
- Excellent readability at all sizes
- Premium, professional feel
```

---

## PART 2: NAVIGATION & HEADER

### Navigation Bar (Fixed/Sticky)
```
Layout:
- Position: Fixed top, sticky behavior
- Height: 70px (md: 80px)
- Background: rgba(10, 14, 39, 0.95) with backdrop blur
- Border Bottom: 1px solid rgba(255, 255, 255, 0.1)
- Z-index: 50

Components:
1. Logo Area (Left)
   - Display Logo SVG or Text: "ELEVATE STUDIO"
   - Height: 40px (md: 48px)
   - Apply gradient text: cyan → blue → purple
   - Hover effect: Subtle glow

2. Navigation Links (Center, Desktop Only)
   - Items: Home | Services | Portfolio | About | Contact
   - Color: White
   - Font Size: 14px (md: 16px)
   - Hover: Cyan underline animation (bottom-to-center reveal)
   - Active: Cyan underline + text glow
   - Spacing: 32px between items

3. CTA Button (Right)
   - Text: "Start Your Project"
   - Background: Gradient from-cyan-400 to-purple-500
   - Padding: 12px 28px
   - Border-radius: 8px
   - Font: 14px weight-600
   - Hover Effects:
     * Scale: 1.05x
     * Box-shadow: 0 0 20px rgba(0, 212, 255, 0.5)
     * Brightness: 1.1
   - Transition: all 300ms ease-out

4. Mobile Menu (< 768px)
   - Hamburger icon (3 lines)
   - Icon color: Cyan
   - On click: Slide-out sidebar from left
   - Sidebar background: rgba(10, 14, 39, 0.98)
   - Sidebar width: 80% or 320px
   - Close button (X) in top-right

Mobile Sidebar Menu:
   - Full-screen overlay on mobile
   - Navigation items stacked vertically
   - Padding: 24px
   - Item height: 48px
   - Item color: White
   - Active item: Cyan text + left cyan border
   - CTA button at bottom, full-width
   - Smooth slide-in/out animation (300ms)
```

---

## PART 3: HERO SECTION WITH 3D ANIMATIONS

### Hero Section Structure
```
Container:
- Height: 100vh
- Position: Relative
- Overflow: Hidden
- Background: Gradient from #0A0E27 via #1A1F3A to #0A0E27

Layers (Bottom to Top):
1. 3D Canvas Background (using Three.js)
2. Gradient Overlay
3. Animated Wave Shapes
4. Floating Particles
5. Content Layer (text & CTAs)
```

### 3D Canvas Background (Three.js)
```
Scene Setup:
- Renderer: WebGL with alpha=true
- Camera: PerspectiveCamera, 75° FOV
- Clear color: 0x0A0E27 (transparent)
- Pixel ratio: window.devicePixelRatio (capped at 2 for mobile)
- Antialias: true
- Quality: Adjust based on device (mobile: lower quality)

3D Elements:

A) Layered Wave Mesh
   - Create multiple wave layers using BufferGeometry
   - Use ShaderMaterial with custom vertex shader
   - Wave animation:
     * Amplitude: 10-15 units
     * Frequency: 0.5-0.8
     * Speed: 0.5-1.0
     * Multiple layers with different speeds (parallax effect)
   
   Wave Colors (using layer-based coloring):
   - Layer 1: #0052CC (deep blue)
   - Layer 2: #0066FF (electric blue)
   - Layer 3: #00A8FF (bright cyan)
   - Layer 4: #00D4FF (cyan accent)
   - Layer 5: #A855F7 (purple)
   
   Lighting:
   - PointLight: Position (50, 50, 50), Color white, Intensity 1
   - PointLight: Position (-50, 20, 30), Color #00D4FF, Intensity 0.6
   - HemisphereLight: Sky #1A1F3A, Ground #0A0E27, Intensity 0.5

B) Floating Particles System
   - Particle count: 300-500 (reduced on mobile)
   - Particle type: Small spheres or points
   - Colors: Cyan (#00D4FF), Electric Blue (#0066FF)
   - Size: 0.3-0.8 units
   - Emissive: true, emissiveIntensity: 0.8
   - Animation:
     * Floating motion: sine wave vertical movement
     * Horizontal drift: slow, randomized
     * Twinkle effect: opacity variation
     * Speed: slow, contemplative (2-4 second cycle)
   
   - Distribution: Random throughout scene
   - Depth: From -30 to 30 units (camera at 0)

C) Animated Shapes (Optional Enhancement)
   - Torus geometry: Rotating, thin ring
   - Octahedron geometry: Slowly rotating
   - Position: Distributed throughout scene
   - Color: Transparent with cyan glow
   - Wireframe: false
   - Emissive glow: 0.6

Camera Movement:
- Base position: (0, 0, 30)
- Mouse tracking: Camera X/Y follow mouse at 0.05 offset
- On scroll: Camera Z increases (move forward as page scrolls)
- Smooth lerp animation for camera movement

Responsive Optimization:
- Desktop: Full quality, 500 particles, all effects
- Tablet (< 1024px): Medium quality, 300 particles
- Mobile (< 768px): Low quality, 150 particles, simplified waves
- Very low-end devices: Disable Three.js, use CSS gradient fallback

Animation Loop:
- requestAnimationFrame for smooth 60 FPS
- Update particles position each frame
- Rotate wave meshes incrementally
- Update camera based on mouse/scroll
- Render scene continuously
```

### Foreground Content (Hero Text & CTAs)
```
Positioning:
- Absolute centering: top-1/2, left-1/2, -translate-x-1/2 -translate-y-1/2
- Z-index: 10 (above background)

Main Headline:
- Text: "Transform Ideas Into Compelling Digital Experiences"
- Font: 48px (sm: 56px, md: 64px, lg: 72px)
- Font-weight: 800
- Line-height: 1.1
- Color: White
- Letter-spacing: -0.02em
- Text-align: center
- Animation on load:
  * Initial: opacity: 0, y: 20px
  * Animate to: opacity: 1, y: 0
  * Duration: 0.8s, delay: 0.2s
  * Easing: cubic-bezier(0.4, 0, 0.2, 1)

Subheadline:
- Text: "Premium creative services that elevate your brand"
- Font: 16px (md: 18px, lg: 20px)
- Font-weight: 400
- Color: #D1D5DB (light gray)
- Letter-spacing: 0.5px
- Text-align: center
- Margin-top: 16px (md: 24px)
- Animation on load:
  * Initial: opacity: 0, y: 20px
  * Animate to: opacity: 1, y: 0
  * Duration: 0.8s, delay: 0.4s
  * Easing: cubic-bezier(0.4, 0, 0.2, 1)

CTA Button Container:
- Display: flex
- Justify-content: center
- Gap: 16px (md: 24px)
- Flex-direction: column (sm), row (md+)
- Margin-top: 32px (md: 48px)
- Width: 100% (sm), auto (md+)
- Padding: 0 16px (sm)

Button 1: "View Our Work" (Outlined)
- Background: transparent
- Border: 2px solid white
- Text color: white
- Padding: 14px 32px (md: 16px 40px)
- Border-radius: 8px
- Font: 16px weight-600
- Width: 100% (sm), auto (md+)
- Hover effects:
  * Background: white
  * Text color: #0A0E27
  * Scale: 1.05x
  * Transition: all 300ms ease-out
- Focus: Ring 2px #00D4FF

Button 2: "Get Started" (Filled Gradient)
- Background: linear-gradient(135deg, #00D4FF, #A855F7)
- Text color: white
- Padding: 14px 32px (md: 16px 40px)
- Border-radius: 8px
- Font: 16px weight-600
- Width: 100% (sm), auto (md+)
- Box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3)
- Hover effects:
  * Scale: 1.05x
  * Box-shadow: 0 20px 50px rgba(0, 212, 255, 0.5)
  * Background animation: rotate gradient
  * Transition: all 300ms ease-out
- Active/Tap: Scale 0.95x
- Focus: Ring 2px rgba(0, 212, 255, 0.5)

Scroll Indicator (Bottom of Hero):
- Position: absolute, bottom-8, left-1/2, -translate-x-1/2
- Component: Animated chevron/arrow pointing down
- Color: #00D4FF
- Animation: bounce (0.8s, infinite)
  * Keyframes: 0% (y: 0), 50% (y: 10px), 100% (y: 0)
- Opacity: 0.7
- Hover: Opacity 1.0

Mobile Considerations:
- Stack buttons vertically
- Increase touch target: 44px minimum height
- Adjust font sizes for readability
- Single column layout
- More spacing between elements
```

---

## PART 4: SERVICES SECTION

### Section Container
```
Background: white
Padding: 80px 24px (md: 120px 48px)
Max-width: 1280px container, centered

Section Header:
- Title: "Our Services"
  * Font: 40px (md: 48px, lg: 56px)
  * Weight: 700
  * Color: #1A1F3A
  * Text-align: center
  * Margin-bottom: 16px

- Subtitle: "We offer comprehensive creative solutions tailored to your needs"
  * Font: 16px (md: 18px)
  * Weight: 400
  * Color: #6B7280
  * Text-align: center
  * Max-width: 600px, centered
  * Margin-top: 16px
  * Margin-bottom: 64px
```

### Service Cards Grid
```
Grid Layout:
- Grid-cols: 1 (sm), 2 (md), 4 (lg)
- Gap: 32px (md: 48px)
- Animation on load: Stagger fade-in effect (100ms delay between cards)

Card Structure (4 cards total):

Card Container:
- Background: white
- Border: 2px solid #E5E7EB
- Border-radius: 16px
- Padding: 32px (md: 40px)
- Box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05)
- Transition: all 300ms ease-out

Hover Effects:
- Scale: 1.05x
- Box-shadow: 0 20px 60px rgba(0, 212, 255, 0.15)
- Border-color: #A855F7
- Background: rgba(168, 85, 247, 0.02)

Service Icon:
- Size: 64px × 64px
- Margin-bottom: 24px
- Color: #A855F7 (gradient from #00D4FF)
- Font-size: 40px
- Display: flex, align-center, justify-center
- Background: rgba(168, 85, 247, 0.1)
- Border-radius: 12px
- Transition: all 300ms

On card hover, icon:
- Scale: 1.1x
- Color shift: more vibrant
- Background: more opaque

Service Title:
- Font: 20px, weight-700
- Color: #1A1F3A
- Margin-bottom: 12px
- Transition: color 300ms

On card hover:
- Color: #A855F7

Service Description:
- Font: 14px, weight-400
- Color: #6B7280
- Line-height: 1.6
- Margin-bottom: 24px
- Min-height: 60px (for consistency)

Learn More Link:
- Text: "Learn More →"
- Font: 14px, weight-600
- Color: #A855F7
- Display: inline-flex
- Gap: 8px
- Align-items: center
- Cursor: pointer
- Transition: all 300ms

On hover:
- Gap: 16px (arrow moves right)
- Color: #00D4FF

Service Cards Content:

1. Video Editing
   - Icon: Video camera or film reel
   - Description: "Cinematic storytelling through expert post-production, color grading, and sound design that brings your vision to life."

2. Graphic Design
   - Icon: Palette or pen tool
   - Description: "Custom visual assets and digital designs that captivate, communicate, and create lasting impressions."

3. Branding
   - Icon: Sparkle or crown
   - Description: "Complete brand development from strategy to guidelines, positioning your business as a market leader."

4. Website Development
   - Icon: Code or layout
   - Description: "High-performance, beautiful websites built for conversion, user experience, and your business growth."
```

---

## PART 5: PROCESS TIMELINE SECTION

### Section Container
```
Background: linear-gradient(135deg, #0A0E27, #1A1F3A)
Padding: 80px 24px (md: 120px 48px)
Text color: white
Max-width: 1280px container, centered

Section Header:
- Title: "How We Work"
  * Font: 40px (md: 48px, lg: 56px)
  * Weight: 700
  * Color: white
  * Text-align: center
  * Margin-bottom: 64px
```

### Timeline Layout
```
Desktop (>= 1024px):
- Grid: 4 columns
- Connectors: Horizontal lines between steps
- Connector styling:
  * Height: 2px
  * Background: linear-gradient(90deg, #00D4FF transparent)
  * Position: absolute, top-20
  * Width: calc(100% - 40px)

Mobile (< 1024px):
- Display: flex, flex-direction: column
- Gap: 32px
- No connectors (or vertical connectors)

Step Container:
- Background: rgba(255, 255, 255, 0.05)
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Border-radius: 12px
- Padding: 32px
- Backdrop-filter: blur(10px)
- Position: relative
- Transition: all 300ms

Hover Effects:
- Border-color: rgba(0, 212, 255, 0.5)
- Background: rgba(0, 212, 255, 0.05)
- Box-shadow: 0 8px 32px rgba(0, 212, 255, 0.1)
- Scale: 1.02x (desktop only)

Step Number:
- Font: 48px, weight-700
- Color: #00D4FF
- Margin-bottom: 16px
- Opacity: 0.8

Step Title:
- Font: 20px, weight-700
- Color: white
- Margin-bottom: 12px

Step Description:
- Font: 14px, weight-400
- Color: #D1D5DB
- Line-height: 1.6
- Max-width: 300px

Timeline Steps (4 Steps):

1. Discovery & Strategy
   - Description: "Understanding your vision, market, and objectives to create a solid foundation for success."

2. Creative Development
   - Description: "Ideation and design exploration, bringing your concept to life with innovative approaches."

3. Execution & Refinement
   - Description: "Building and refining with precision, ensuring every detail aligns with your brand vision."

4. Launch & Support
   - Description: "Deploying your project and providing ongoing support for continued growth and success."

Animation:
- Entrance: Stagger fade-in, 100ms delay per step
- On scroll: Fade-in animation when step enters viewport
- Connector line: Animate from left-to-right on page load (1.5s duration)
```

---

## PART 6: PORTFOLIO SECTION

### Section Container
```
Background: white
Padding: 80px 24px (md: 120px 48px)
Max-width: 1280px container, centered

Section Header:
- Title: "Our Work"
  * Font: 40px (md: 48px, lg: 56px)
  * Weight: 700
  * Color: #1A1F3A
  * Text-align: center
  * Margin-bottom: 16px

- Subtitle: "Explore recent projects we're proud of"
  * Font: 16px (md: 18px)
  * Weight: 400
  * Color: #6B7280
  * Text-align: center
  * Margin-bottom: 48px
```

### Filter Buttons (Optional)
```
Container:
- Display: flex
- Justify-content: center
- Gap: 12px
- Flex-wrap: wrap
- Margin-bottom: 48px

Filter Button:
- Padding: 10px 20px
- Border: 2px solid #E5E7EB
- Border-radius: 24px
- Background: white
- Font: 14px, weight-500
- Color: #6B7280
- Cursor: pointer
- Transition: all 300ms

Hover:
- Border-color: #A855F7
- Color: #A855F7
- Background: rgba(168, 85, 247, 0.05)

Active (Selected):
- Background: linear-gradient(135deg, #00D4FF, #A855F7)
- Border-color: transparent
- Color: white
- Box-shadow: 0 8px 20px rgba(0, 212, 255, 0.3)

Filters:
- All
- Video Editing
- Graphic Design
- Branding
- Website Development
```

### Portfolio Grid
```
Grid Layout:
- Grid-cols: 1 (sm), 2 (md), 3 (lg)
- Gap: 24px (md: 32px)
- Animation on load: Stagger fade-in, 80ms delay per card

Portfolio Card:
- Border-radius: 16px
- Overflow: hidden
- Group class for hover effects
- Background: #1A1F3A
- Height: 320px (md: 380px)
- Position: relative
- Cursor: pointer
- Transition: all 300ms

Image Container:
- Width: 100%
- Height: 100%
- Background: linear-gradient(135deg, #0052CC, #A855F7)
- Position: relative
- Overflow: hidden

Image:
- Width: 100%
- Height: 100%
- Object-fit: cover
- Transition: transform 400ms cubic-bezier(0.4, 0, 0.2, 1)
- On card hover: Scale 1.1x

Overlay (Appears on Hover):
- Position: absolute, inset-0
- Background: rgba(0, 0, 0, 0.6)
- Backdrop-filter: blur(4px)
- Opacity: 0 normally
- Opacity: 1 on group-hover
- Display: flex, flex-direction: column, justify-center, items-center
- Transition: opacity 300ms

Overlay Content:
- Text-align: center
- Color: white

Project Category:
- Font: 12px, weight-600
- Color: #00D4FF
- Text-transform: uppercase
- Letter-spacing: 1px
- Margin-bottom: 12px
- Opacity: 0
- Scale: 0.9
- Transform in overlay on hover

Project Title:
- Font: 24px, weight-700
- Color: white
- Margin-bottom: 12px
- Opacity: 0
- Scale: 0.9
- Transform in overlay on hover

Project Description:
- Font: 14px, weight-400
- Color: #D1D5DB
- Max-width: 200px
- Line-clamp: 2
- Opacity: 0
- Scale: 0.9
- Transform in overlay on hover

View Button:
- Background: #A855F7
- Color: white
- Padding: 10px 24px
- Border-radius: 6px
- Font: 12px, weight-600
- Margin-top: 16px
- Transform: scale(0.8)
- Opacity: 0
- Transition: all 300ms
- On card hover: opacity-100, scale-100
- On button hover: background #00D4FF, scale 1.05x

Sample Portfolio Projects (6+ items):
1. "Luxury Fashion Campaign" - Category: Video Editing
2. "Tech Startup Branding" - Category: Branding
3. "E-commerce Website" - Category: Web Development
4. "Social Media Graphics" - Category: Graphic Design
5. "Product Launch Video" - Category: Video Editing
6. "Brand Identity System" - Category: Branding

Animation Entrance:
- Initial: opacity: 0, scale: 0.9
- Animate: opacity: 1, scale: 1
- Staggered with 80ms delay per card
- Duration: 0.6s
```

---

## PART 7: TESTIMONIALS CAROUSEL SECTION

### Section Container
```
Background: linear-gradient(to bottom, #F9FAFB, white)
Padding: 80px 24px (md: 120px 48px)
Max-width: 1280px container, centered

Section Header:
- Title: "What Our Clients Say"
  * Font: 40px (md: 48px, lg: 56px)
  * Weight: 700
  * Color: #1A1F3A
  * Text-align: center
  * Margin-bottom: 64px
```

### Testimonial Carousel
```
Carousel Container:
- Position: relative
- Max-width: 900px, centered
- Height: auto (content-based)

Testimonial Card:
- Background: white
- Border: 1px solid #E5E7EB
- Border-left: 4px solid #A855F7
- Border-radius: 12px
- Padding: 40px (md: 48px)
- Box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05)
- Min-height: 300px

Quote Text:
- Font: 18px (md: 20px)
- Font-style: italic
- Weight: 500
- Color: #1A1F3A
- Line-height: 1.8
- Margin-bottom: 32px

Client Info Section:
- Display: flex
- Align-items: center
- Gap: 16px
- Margin-top: 32px

Client Avatar:
- Width: 56px, Height: 56px
- Border-radius: 50%
- Background: linear-gradient(135deg, #00D4FF, #A855F7)
- Flex-shrink: 0
- Display: flex
- Align-items: center
- Justify-content: center
- Color: white
- Font-weight: 700
- Font-size: 20px

Client Details:
- Flex: 1

Client Name:
- Font: 16px, weight-700
- Color: #1A1F3A
- Margin-bottom: 4px

Client Title & Company:
- Font: 12px, weight-500
- Color: #6B7280
- Text-transform: uppercase
- Letter-spacing: 0.5px

Star Rating:
- Display: flex
- Gap: 4px
- Margin-top: 8px
- Star color: #FBBF24 (amber)
- Font-size: 16px

Carousel Navigation:

Pagination Dots:
- Position: absolute, bottom--16
- Display: flex
- Gap: 12px
- Justify-content: center
- Width: 100%

Dot:
- Width: 12px, Height: 12px
- Border-radius: 50%
- Background: #E5E7EB
- Cursor: pointer
- Transition: all 300ms
- Border: 2px solid transparent

Active Dot:
- Background: #A855F7
- Width: 32px
- Border-radius: 6px

Dot Hover:
- Background: #D1D5DB

Arrow Buttons (Optional):
- Position: absolute, top-1/2, -translate-y-1/2
- Size: 44px × 44px
- Background: white
- Border: 2px solid #E5E7EB
- Border-radius: 50%
- Color: #6B7280
- Font-size: 20px
- Cursor: pointer
- Transition: all 300ms
- Hidden on mobile

Left Arrow:
- Left: -60px

Right Arrow:
- Right: -60px

Arrow Hover:
- Background: #A855F7
- Border-color: #A855F7
- Color: white

Carousel Behavior:
- Auto-rotate: Change slide every 5 seconds
- Pause on hover: Stop rotation when hovering over card
- Manual navigation: Click dots or arrows to change slide
- Transition: Smooth fade effect between slides (500ms)

Sample Testimonials (3+ items):

Testimonial 1:
- Name: Sarah Chen
- Title: Creative Director
- Company: Luna Brand Studio
- Quote: "Elevate Studio transformed our brand vision into a stunning digital presence. Their attention to detail and creative expertise is unmatched. We couldn't be happier with the results!"

Testimonial 2:
- Name: Marcus Johnson
- Title: Founder & CEO
- Company: TechFlow Innovations
- Quote: "Working with Elevate Studio was a game-changer for our startup. They didn't just deliver a website—they delivered a complete brand experience that resonates with our customers."

Testimonial 3:
- Name: Emma Rodriguez
- Title: Marketing Manager
- Company: Global Ventures Co.
- Quote: "Professional, creative, and results-driven. The team understood our needs perfectly and exceeded our expectations. Highly recommended for any creative project!"

Animation:
- Card entrance: Fade-in, scale 0.95 to 1
- Slide transition: Cross-fade effect (500ms)
- Dot animation: Scale up when becoming active
```

---

## PART 8: SERVICE INQUIRY FORM SECTION

### Section Container
```
Background: linear-gradient(135deg, #F9FAFB, #F3F4F6)
Padding: 80px 24px (md: 120px 48px)
Max-width: 1280px container, centered

Section Header:
- Title: "Ready to Elevate Your Project?"
  * Font: 40px (md: 48px, lg: 56px)
  * Weight: 700
  * Color: #1A1F3A
  * Text-align: center
  * Margin-bottom: 16px

- Subtitle: "Let's discuss your creative vision and bring it to life"
  * Font: 16px (md: 18px)
  * Weight: 400
  * Color: #6B7280
  * Text-align: center
  * Max-width: 600px, centered
  * Margin-bottom: 48px
```

### Form Container & Layout
```
Form Wrapper:
- Background: white
- Border: 1px solid #E5E7EB
- Border-radius: 16px
- Box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08)
- Max-width: 700px, centered
- Padding: 48px (md: 64px)

Form Layout:
- Grid: 2 columns (md+), 1 column (sm)
- Gap: 24px

Full-width Fields:
- Grid-column: span 2 (md+), span 1 (sm)
- Email, Company Name, Project Description, Checkbox, Submit Button
```

### Individual Form Fields

#### General Field Styling
```
Label:
- Display: block
- Font: 14px, weight-600
- Color: #1A1F3A
- Margin-bottom: 8px

Required Indicator:
- Content: " *"
- Color: #EF4444 (red)
- Margin-left: 4px

Input/Select/Textarea:
- Width: 100%
- Padding: 12px 16px
- Font: 14px, weight-400
- Border: 2px solid #E5E7EB
- Border-radius: 8px
- Background: #FAFAFA
- Color: #1A1F3A
- Placeholder-color: #9CA3AF
- Transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1)

Focus State:
- Border-color: #A855F7
- Background: white
- Outline: none
- Box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.1)

Filled State:
- Border-color: #E5E7EB
- Background: white

Error State:
- Border-color: #EF4444
- Background: rgba(239, 68, 68, 0.02)
- Box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1)

Disabled State:
- Background: #F3F4F6
- Cursor: not-allowed
- Opacity: 0.6

Error Message:
- Font: 12px, weight-500
- Color: #EF4444
- Margin-top: 6px
- Display: block
- Hidden by default (display: none)
- Shown when field has error
```

### Specific Form Fields

```
1. Full Name (Column 1)
   - Type: text
   - Placeholder: "John Doe"
   - Validation: Required, min 2 chars, max 100 chars

2. Phone Number (Column 2, md+)
   - Type: tel
   - Placeholder: "+1 (555) 123-4567"
   - Validation: Valid phone format

3. Email (Full Width)
   - Type: email
   - Placeholder: "john@example.com"
   - Validation: Required, valid email format
   - Error message: "Please enter a valid email address"

4. Company Name (Column 1)
   - Type: text
   - Placeholder: "Your Company"
   - Validation: Required, max 100 chars

5. Service Type (Column 2)
   - Type: select
   - Options:
     * -- Select a service --
     * Video Editing
     * Graphic Design
     * Branding
     * Website Development
     * Other
   - Validation: Required
   - Custom select styling:
     * Background: white with dropdown arrow image
     * Arrow: Icon from Heroicons or similar
     * Color on focus: #A855F7

6. Project Description (Full Width)
   - Type: textarea
   - Rows: 4 (auto-expand on input)
   - Placeholder: "Tell us about your project, goals, and vision..."
   - Validation: Required, min 10 chars, max 2000 chars
   - Min-height: 120px
   - Resize: none (or vertical only)

7. Timeline (Full Width, Column 1)
   - Type: select
   - Options:
     * -- Select timeline --
     * ASAP (within 2 weeks)
     * 1-2 weeks
     * 1 month
     * 2+ months
   - Validation: Required

8. Budget Range (Full Width, Column 2)
   - Type: select
   - Options:
     * -- Select budget --
     * $1-5K
     * $5-10K
     * $10-25K
     * $25K+
     * Not Sure
   - Validation: Required

9. Agreement Checkbox (Full Width)
   - Type: checkbox
   - Layout: flex, gap-3
   - Custom checkbox:
     * Size: 20px × 20px
     * Border: 2px solid #E5E7EB
     * Border-radius: 4px
     * Background: transparent
     * Transition: all 200ms
     * Cursor: pointer
   
   - Checkbox Checked:
     * Background: linear-gradient(135deg, #00D4FF, #A855F7)
     * Border-color: transparent
     * Checkmark: white SVG icon

   - Checkbox Hover:
     * Border-color: #A855F7
     * Background: rgba(168, 85, 247, 0.05)

   - Label:
     * Font: 14px, weight-400
     * Color: #6B7280
     * Cursor: pointer
     * Margin: 0 (aligned with checkbox)
   
   - Label Text: "I agree to be contacted about my project and understand the privacy policy"
   - Link: "privacy policy" with underline, color #A855F7, hover #00D4FF

10. Submit Button (Full Width)
    - Text: "Send Inquiry" or "Let's Create Together"
    - Type: button
    - Full-width: true
    - Height: 48px (md: 56px)
    - Font: 16px (md: 18px), weight-600
    - Color: white
    - Background: linear-gradient(135deg, #00D4FF, #A855F7)
    - Border: none
    - Border-radius: 8px
    - Cursor: pointer
    - Margin-top: 24px
    - Transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1)
    
    Hover:
    - Scale: 1.02x
    - Box-shadow: 0 20px 50px rgba(0, 212, 255, 0.3)
    - Brightness: 1.05

    Active/Tap:
    - Scale: 0.98x

    Disabled:
    - Opacity: 0.6
    - Cursor: not-allowed
    - Pointer-events: none
    - Scale: 1 (no hover effects)

    Loading State:
    - Display spinner icon (animated rotation)
    - Text changes to "Sending..."
    - Button disabled during submission
    - Duration: Show spinner for 1-2 seconds

    Success State:
    - Background changes to #10B981 (green)
    - Icon changes to checkmark ✓
    - Text changes to "Inquiry Sent Successfully!"
    - Auto-revert to original state after 3 seconds
    - Or: Display success message separately
```

### Form Validation & Feedback

#### Client-Side Validation
```
On Form Load:
- No validation errors displayed
- All fields clean

On Field Change:
- Real-time validation for some fields
- Email validation on blur
- Name/company validation on blur
- Debounced validation (300ms)

On Form Submit:
- Validate all required fields
- Show error messages for invalid fields
- Prevent submission if validation fails
- Focus on first error field
- Scroll to first error (smooth scroll)

Validation Rules:
- Full Name: Required, 2-100 characters, letters & spaces only
- Email: Required, valid email format
- Company Name: Required, 1-100 characters
- Phone: Optional, valid phone format if provided
- Service Type: Required
- Project Description: Required, 10-2000 characters
- Timeline: Required
- Budget: Required
- Checkbox: Required (must be checked)

Error Messages:
- "Full name is required"
- "Please enter a valid email address"
- "Company name is required"
- "Phone number format is invalid"
- "Please select a service"
- "Project description must be between 10-2000 characters"
- "Please select a timeline"
- "Please select a budget range"
- "You must agree to be contacted"
```

#### API Submission & Feedback
```
Submission Process:
1. Form is valid → Disable submit button
2. Show loading spinner
3. Send POST request to /api/inquiries/
4. Request body includes all form data

Success Response:
- Status: 201 Created
- Response: { status: "success", message: "..." }
- Actions:
  * Change button to green checkmark
  * Display success message: "Thank you! We'll be in touch soon."
  * Reset form after 2 seconds
  * Show toast notification (optional)

Error Response:
- Status: 400+ (error)
- Response: { status: "error", errors: {...} }
- Actions:
  * Show button red with error icon ✗
  * Display error message above form
  * Show field-specific errors
  * Allow user to retry

Network Error:
- Show general error: "Something went wrong. Please try again."
- Retry button
- Log error to console (dev only)

Timeout:
- Show: "Request timed out. Please try again."
- Auto-retry after 2 seconds (optional)
```

#### Toast Notification
```
Success Toast:
- Position: fixed, bottom-4 right-4 (md: bottom-8 right-8)
- Background: #10B981 (green)
- Text: white
- Icon: checkmark ✓
- Message: "Inquiry sent successfully! We'll contact you soon."
- Padding: 16px 24px
- Border-radius: 8px
- Box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2)
- Font: 14px, weight-500
- Animation: Slide-in from bottom-right (300ms)
- Auto-dismiss: After 4 seconds, slide-out
- Z-index: 50

Error Toast:
- Background: #EF4444 (red)
- Icon: alert ⚠
- Message: "Something went wrong. Please try again."
- Otherwise same as success
```

### Form Reset
```
After Successful Submission:
- Clear all input values
- Reset all validation states
- Re-enable submit button
- Optional: Show confetti animation
- Optional: Display success message
- Timing: 2-3 seconds after success
```

### Backend Integration

#### API Endpoint
```
URL: POST /api/inquiries/
Method: POST
Content-Type: application/json

Request Body:
{
  "full_name": "string",
  "email": "string",
  "company_name": "string",
  "phone_number": "string",
  "service_type": "string",
  "project_description": "string",
  "timeline": "string",
  "budget_range": "string",
  "agreed_to_contact": boolean
}

Success Response (201):
{
  "status": "success",
  "message": "Thank you for your inquiry!",
  "inquiry_id": "uuid"
}

Error Response (400):
{
  "status": "error",
  "errors": {
    "email": ["Enter a valid email address."],
    "project_description": ["This field is required."]
  }
}

Server Error Response (500):
{
  "status": "error",
  "message": "Something went wrong. Please try again."
}
```

#### Email Notifications

Admin Email (sent to admin@elevatestudio.com):
```
Subject: New Project Inquiry from {full_name}
Template: admin_inquiry_email.html

Content:
- Header: "New Project Inquiry"
- Client info: Name, Email, Company, Phone
- Service requested: {service_type}
- Project description: {project_description}
- Timeline: {timeline}
- Budget: {budget_range}
- Submission date/time
- Direct reply link
- Dashboard link to manage inquiries
```

Client Confirmation Email (sent to client email):
```
Subject: We Received Your Inquiry - Elevate Studio
Template: client_confirmation_email.html

Content:
- Greeting: "Hi {full_name},"
- Confirmation message
- What to expect next (timeline)
- Contact information
- FAQ link
- Social media links
- Unsubscribe option (if applicable)
```

#### Django Backend Setup
```
Model (ServiceInquiry):
- full_name: CharField(max_length=100)
- email: EmailField()
- company_name: CharField(max_length=100)
- phone_number: CharField(max_length=20)
- service_type: CharField(choices=[...])
- project_description: TextField()
- timeline: CharField(choices=[...])
- budget_range: CharField(choices=[...])
- agreed_to_contact: BooleanField()
- created_at: DateTimeField(auto_now_add=True)
- updated_at: DateTimeField(auto_now=True)
- is_reviewed: BooleanField(default=False)

Serializer:
- Validate email format
- Validate required fields
- Save to database on valid submission

View:
- Create inquiry instance
- Send admin email (async with Celery)
- Send client confirmation email (async with Celery)
- Return success response
- Handle errors gracefully
```
```

---

## PART 9: ABOUT SECTION

### Section Container
```
Background: linear-gradient(135deg, #0A0E27, #1A1F3A)
Padding: 80px 24px (md: 120px 48px)
Text color: white
Max-width: 1280px container, centered

Section Header:
- Title: "About Elevate Studio"
  * Font: 40px (md: 48px, lg: 56px)
  * Weight: 700
  * Color: white
  * Text-align: center
  * Margin-bottom: 48px
```

### Content Layout
```
Grid: 1 column (sm), 2 columns (md+)
Gap: 48px (md: 64px)

Left Column (Story):

Company Story:
- Font: 16px (md: 18px)
- Weight: 400
- Line-height: 1.8
- Color: #D1D5DB
- Margin-bottom: 24px per paragraph

Story Content (3-4 paragraphs):
- Founded in [year], Elevate Studio emerged from a passion to transform ideas into compelling digital experiences.
- We believe that great creative work goes beyond aesthetics—it tells stories, connects emotions, and drives real business results.
- Our team of talented designers, developers, and strategists work collaboratively with clients to push boundaries and exceed expectations.
- We're committed to excellence, innovation, and building lasting partnerships with every project we undertake.

Right Column (Values):

Value Cards (4 cards):

Card Container:
- Background: rgba(255, 255, 255, 0.05)
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Border-radius: 12px
- Padding: 28px
- Backdrop-filter: blur(10px)
- Margin-bottom: 20px
- Transition: all 300ms

Card Hover:
- Border-color: rgba(0, 212, 255, 0.5)
- Background: rgba(0, 212, 255, 0.05)
- Scale: 1.02x

Card Icon:
- Font-size: 32px
- Margin-bottom: 16px

Card Title:
- Font: 18px, weight-700
- Color: white
- Margin-bottom: 8px

Card Description:
- Font: 14px, weight-400
- Color: #D1D5DB
- Line-height: 1.6

Values:

1. Creativity
   - Icon: Lightbulb 💡 or Sparkle ✨
   - Description: "Pushing creative boundaries and bringing innovative ideas to life."

2. Quality
   - Icon: Star ⭐ or Trophy 🏆
   - Description: "Excellence in every detail, from concept to execution."

3. Collaboration
   - Icon: Handshake 🤝 or People 👥
   - Description: "Your vision is our mission—we work as an extension of your team."

4. Innovation
   - Icon: Rocket 🚀 or Zap ⚡
   - Description: "Staying ahead of industry trends and leveraging cutting-edge technologies."

Optional: Team Section
- Margin-top: 64px
- Padding-top: 64px
- Border-top: 1px solid rgba(255, 255, 255, 0.1)

Team Title:
- Font: 32px, weight-700
- Color: white
- Margin-bottom: 32px

Team Grid: 2-4 columns
- Gap: 32px

Team Member Card:
- Border-radius: 12px
- Overflow: hidden
- Background: rgba(255, 255, 255, 0.05)
- Border: 1px solid rgba(255, 255, 255, 0.1)

Member Avatar:
- Width: 100%
- Height: 240px
- Object-fit: cover
- Background: linear-gradient(135deg, #00D4FF, #A855F7)

Member Name:
- Font: 18px, weight-700
- Color: white
- Padding: 16px

Member Position:
- Font: 13px, weight-500
- Color: #00D4FF
- Text-transform: uppercase
- Letter-spacing: 1px
```

---

## PART 10: FAQ SECTION (OPTIONAL)

### Section Container
```
Background: white
Padding: 80px 24px (md: 120px 48px)
Max-width: 900px container, centered

Section Header:
- Title: "Frequently Asked Questions"
  * Font: 40px (md: 48px, lg: 56px)
  * Weight: 700
  * Color: #1A1F3A
  * Text-align: center
  * Margin-bottom: 64px
```

### FAQ Items
```
Container:
- Display: flex
- Flex-direction: column
- Gap: 12px

FAQ Item:
- Background: #F9FAFB
- Border: 1px solid #E5E7EB
- Border-radius: 12px
- Overflow: hidden
- Transition: all 300ms

FAQ Item Hover:
- Border-color: #A855F7
- Background: rgba(168, 85, 247, 0.02)

Question Button:
- Width: 100%
- Padding: 20px 24px
- Text-align: left
- Font: 16px (md: 18px)
- Font-weight: 600
- Color: #1A1F3A
- Background: transparent
- Border: none
- Cursor: pointer
- Display: flex
- Justify-content: space-between
- Align-items: center
- Transition: color 300ms

Question Hover:
- Color: #A855F7

Arrow Icon:
- Font-size: 20px
- Color: #A855F7
- Transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1)
- Transform: rotate(0) normally
- Transform: rotate(180deg) when expanded

Answer Container:
- Max-height: 0
- Overflow: hidden
- Transition: max-height 300ms cubic-bezier(0.4, 0, 0.2, 1)
- Max-height: 500px when expanded

Answer Content:
- Padding: 20px 24px
- Font: 14px (md: 16px)
- Font-weight: 400
- Color: #6B7280
- Line-height: 1.8
- Background: rgba(168, 85, 247, 0.02)

Sample FAQs (6 items):

1. Q: What's your typical project timeline?
   A: Project timelines vary based on scope and complexity. Typically, a branding project takes 2-4 weeks, while website development ranges from 4-12 weeks. During our discovery call, we'll provide a detailed timeline tailored to your needs.

2. Q: Do you work with remote clients?
   A: Absolutely! We work with clients worldwide. We use a combination of video calls, project management tools, and shared documentation to ensure seamless collaboration regardless of location.

3. Q: What's included in your discovery call?
   A: Our discovery call covers your project goals, vision, target audience, budget, and timeline. It's a no-pressure conversation to understand your needs and determine if we're a good fit for your project.

4. Q: Can you work with my existing design or rebrand?
   A: Yes! We can work with your existing designs and help you refine them, or we can create a completely new brand identity from scratch. We're flexible and adapt to your specific needs.

5. Q: What's your revision policy?
   A: Our packages include a certain number of revision rounds. Minor adjustments are included in most deliverables, while major changes may incur additional fees. We'll discuss this in detail during the project kickoff.

6. Q: How do you handle project communication and updates?
   A: We maintain regular communication through scheduled check-ins, project management platforms, and shared documentation. You'll always know where your project stands and can reach out anytime with questions or feedback.
```

---

## PART 11: FOOTER

### Footer Container
```
Background: linear-gradient(180deg, #0A0E27, #000000)
Padding: 48px 24px (md: 64px 48px) for content
Border-top: 1px solid rgba(255, 255, 255, 0.1)
Color: white

Main Footer Content:
- Max-width: 1280px container, centered
- Grid: 1 column (sm), 2 columns (md), 4 columns (lg)
- Gap: 32px (md: 48px)
- Margin-bottom: 32px
```

### Footer Columns

```
Column 1 - Logo & Description:
- Logo: "ELEVATE STUDIO" (gradient text) or SVG logo
- Height: 32px
- Margin-bottom: 16px
- Description: "Transforming creative ideas into compelling digital experiences."
- Font: 14px, weight-400
- Color: #9CA3AF
- Max-width: 280px
- Line-height: 1.6

Social Icons (Margin-top: 20px):
- Display: flex
- Gap: 12px
- Icons: LinkedIn, Instagram, Twitter, Dribbble, YouTube
- Icon size: 20px
- Background: rgba(255, 255, 255, 0.1)
- Width/Height: 40px
- Border-radius: 8px
- Display: flex, align-center, justify-center
- Color: #D1D5DB
- Transition: all 300ms
- Hover: Background #A855F7, Color white

Column 2 - Services:
- Title: "Services"
  * Font: 16px, weight-700
  * Color: white
  * Margin-bottom: 16px

- Links: Video Editing, Graphic Design, Branding, Website Development
  * Font: 14px, weight-400
  * Color: #9CA3AF
  * Hover: Color #00D4FF
  * Margin-bottom: 12px
  * Transition: color 300ms
  * Cursor: pointer

Column 3 - Company:
- Title: "Company"
  * Font: 16px, weight-700
  * Color: white
  * Margin-bottom: 16px

- Links: About, Portfolio, Process, Contact
  * Font: 14px, weight-400
  * Color: #9CA3AF
  * Hover: Color #00D4FF
  * Margin-bottom: 12px
  * Transition: color 300ms
  * Cursor: pointer

Column 4 - Contact:
- Title: "Contact Us"
  * Font: 16px, weight-700
  * Color: white
  * Margin-bottom: 16px

- Email:
  * Font: 14px, weight-400
  * Color: #9CA3AF
  * Hover: Color #00D4FF
  * Margin-bottom: 12px
  * Transition: color 300ms

- Phone:
  * Font: 14px, weight-400
  * Color: #9CA3AF
  * Hover: Color #00D4FF
  * Margin-bottom: 12px
  * Transition: color 300ms

- Address:
  * Font: 14px, weight-400
  * Color: #9CA3AF
  * Line-height: 1.6
```

### Footer Bottom Section
```
Container:
- Display: flex
- Flex-direction: column (sm), row (md)
- Justify-content: space-between
- Align-items: center
- Border-top: 1px solid rgba(255, 255, 255, 0.1)
- Padding-top: 32px
- Gap: 16px

Copyright:
- Font: 14px, weight-400
- Color: #6B7280
- Text: "© 2025 Elevate Studio. All rights reserved."

Legal Links:
- Display: flex
- Gap: 24px (md: 32px)
- Font: 14px, weight-400
- Color: #6B7280

Links:
- Privacy Policy
- Terms of Service
- Cookie Policy

Link Hover:
- Color: #00D4FF
- Transition: color 300ms

Mobile Layout:
- Stack vertically
- Center align
- Single column
```

---

## PART 12: ANIMATIONS & INTERACTIONS

### Animation Framework Setup
```
Primary Library: Framer Motion

Installation: npm install framer-motion

Import: import { motion } from 'framer-motion'
```

### Key Animation Variants

#### Fade In Up (for sections on scroll)
```javascript
const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}
```

#### Stagger Container (for multiple children)
```javascript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3
    }
  }
}
```

#### Scale Hover (for cards)
```javascript
const scaleHover = {
  rest: {
    scale: 1
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}
```

#### Glow Effect (for buttons)
```javascript
const glowVariants = {
  rest: {
    boxShadow: "0 10px 30px rgba(0, 212, 255, 0.2)"
  },
  hover: {
    boxShadow: "0 20px 50px rgba(0, 212, 255, 0.5)",
    transition: {
      duration: 0.3
    }
  }
}
```

### Page-Specific Animations

#### Hero Section
```
On Mount:
- Headline: Fade in from bottom (opacity 0 → 1, y: 20 → 0)
  Duration: 0.8s, delay: 0.2s
- Subheadline: Fade in from bottom
  Duration: 0.8s, delay: 0.4s
- Buttons: Fade in from bottom
  Duration: 0.8s, delay: 0.6s

Scroll Indicator:
- Bounce animation (continuous)
  Keyframes: 0% (y: 0), 50% (y: 10px), 100% (y: 0)
  Duration: 0.8s, infinitely repeating

Background (Three.js):
- Continuous animation (see Three.js section)
- Camera parallax follows mouse
```

#### Service Cards
```
On Mount:
- Staggered fade-in and scale
- Each card: opacity 0 → 1, scale 0.9 → 1
- Delay: 80ms between cards
- Duration: 0.6s

On Hover:
- Scale: 1 → 1.05x
- Box-shadow: increase
- Border-color: shift to purple
- Icon: scale 1 → 1.1x, color shift
- Transition: 300ms cubic-bezier
```

#### Portfolio Cards
```
On Mount:
- Staggered fade-in and scale
- Delay: 80ms between cards
- Duration: 0.6s

On Hover:
- Image: scale 1 → 1.1x
- Overlay: opacity 0 → 1
- All content in overlay: fade in and scale up
- Transition: 300ms
- Stagger overlay content: 50ms delay
```

#### Testimonial Carousel
```
Card Transition:
- Fade-in and scale effect
- Duration: 500ms
- Ease: cubic-bezier(0.4, 0, 0.2, 1)

Auto-rotation:
- Change slide every 5 seconds
- Pause on hover
- Resume on mouse leave

Dot Navigation:
- Active dot scales up and changes shape
- Smooth transition: 300ms
```

#### Form Inputs
```
On Focus:
- Border-color: #E5E7EB → #A855F7
- Background: #FAFAFA → white
- Box-shadow: fade in
- Transition: 200ms

On Blur:
- Revert to original state
- Show validation error if invalid
- Error state: border #EF4444

On Input:
- Real-time validation for some fields
- Debounce: 300ms
- Clear error message when corrected
```

#### Scroll Animations
```
Intersection Observer Setup:
- Trigger animations when element enters viewport
- rootMargin: "0px 0px -100px 0px"
- threshold: 0

Animations on Scroll:
- Section fade-in: opacity 0 → 1
- Section slide-up: y 30 → 0
- Card stagger: each card with delay
- Duration: 0.6s per animation

Parallax Effects (optional):
- Background moves slower than foreground
- Offset: translateY based on scroll position
- Only on desktop devices
```

### Micro-Interactions

#### Link Hover
```
Effect: Underline reveal animation
- Initially: underline width 0%
- On hover: underline width 100%
- Duration: 300ms
- Direction: left-to-right
- Color: #A855F7 or #00D4FF
```

#### Button Ripple Effect
```
On click: Ripple animation from center
- Radius grows from 0 to full
- Opacity fades out
- Duration: 600ms
- Color: rgba(255, 255, 255, 0.3)
```

#### Loading State
```
Spinner Animation:
- Rotation: 360deg infinite
- Duration: 1s linear
- Color: gradient or single color

Pulse Animation (alternative):
- Scale: 1 → 1.1 → 1
- Opacity: 1 → 0.7 → 1
- Duration: 2s infinite
```

#### Success Animation
```
Checkmark:
- Stroke animation (draw effect)
- Scale: 0 → 1
- Rotation: -45deg → 0
- Duration: 500ms

Background:
- Color fade: gradient → green
- Duration: 300ms

Button text fade and replace:
- Current text: fade out
- Success text: fade in
- Duration: 200ms
```

### Animation Best Practices

```
Performance:
- Use transform and opacity (GPU accelerated)
- Avoid animating width/height/left/right
- Use will-change for heavy animations
- Optimize for 60 FPS

Mobile:
- Respect prefers-reduced-motion media query
- Disable expensive animations on mobile
- Use shorter durations (300ms instead of 500ms)
- Reduce particle count and effects

Accessibility:
- Respect @media (prefers-reduced-motion: reduce)
- Provide fallback for animations
- Ensure animated content remains readable
- Don't use animation as sole indicator

Easing Functions:
- Fast in, slow out: cubic-bezier(0.4, 0, 0.2, 1)
- Bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55)
- Linear: cubic-bezier(0, 0, 1, 1)
- Default: ease-out for most interactions
```

---

## PART 13: THREE.JS IMPLEMENTATION DETAILS

### Three.js Setup
```javascript
// Initialize scene
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000)
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

// Camera position
camera.position.z = 30

// Responsive sizing
const updateSize = () => {
  const width = window.innerWidth
  const height = window.innerHeight
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
}

// Animation loop
const animate = () => {
  requestAnimationFrame(animate)
  
  // Update objects
  wave.rotation.x += 0.001
  particles.rotation.y += 0.0005
  
  renderer.render(scene, camera)
}

animate()
```

### Layered Wave Mesh
```javascript
// Create multiple wave layers
const createWaveLayer = (color, amplitude, speed, offset) => {
  const geometry = new THREE.PlaneGeometry(200, 100, 128, 32)
  
  // Apply wave deformation
  const positionAttribute = geometry.getAttribute('position')
  const positions = positionAttribute.array
  
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i]
    const z = positions[i + 2]
    positions[i + 1] = amplitude * Math.sin(x * 0.05 + time * speed)
  }
  
  const material = new THREE.MeshStandardMaterial({
    color: color,
    metalness: 0.3,
    roughness: 0.4,
    emissive: color,
    emissiveIntensity: 0.2
  })
  
  return new THREE.Mesh(geometry, material)
}

// Add layers
scene.add(createWaveLayer(0x0052CC, 8, 0.5, 0))
scene.add(createWaveLayer(0x0066FF, 12, 0.7, 1))
scene.add(createWaveLayer(0x00A8FF, 10, 0.6, 2))
scene.add(createWaveLayer(0x00D4FF, 6, 0.4, 3))
scene.add(createWaveLayer(0xA855F7, 9, 0.8, 4))
```

### Particle System
```javascript
// Create particles
const particleGeometry = new THREE.BufferGeometry()
const particleCount = isMobile ? 150 : 300

const posArray = new Float32Array(particleCount * 3)
for (let i = 0; i < particleCount * 3; i++) {
  posArray[i] = (Math.random() - 0.5) * 200
}

particleGeometry.setAttribute('position', 
  new THREE.BufferAttribute(posArray, 3)
)

const particlesMaterial = new THREE.PointsMaterial({
  size: 0.5,
  color: 0x00D4FF,
  sizeAttenuation: true,
  transparent: true,
  opacity: 0.8
})

const particles = new THREE.Points(particleGeometry, particlesMaterial)
scene.add(particles)

// Animate particles
const animate = () => {
  requestAnimationFrame(animate)
  
  particles.rotation.x += 0.0001
  particles.rotation.y += 0.0002
  
  const positions = particleGeometry.attributes.position.array
  for (let i = 1; i < positions.length; i += 3) {
    positions[i] += Math.sin(time * 0.5 + i) * 0.01
  }
  
  renderer.render(scene, camera)
}
```

### Lighting Setup
```javascript
// Hemisphere light for ambient
const hemiLight = new THREE.HemisphereLight(0x1A1F3A, 0x0A0E27, 0.5)
scene.add(hemiLight)

// Point light 1 (white)
const pointLight1 = new THREE.PointLight(0xffffff, 1, 100)
pointLight1.position.set(50, 50, 50)
scene.add(pointLight1)

// Point light 2 (cyan)
const pointLight2 = new THREE.PointLight(0x00D4FF, 0.6, 100)
pointLight2.position.set(-50, 20, 30)
scene.add(pointLight2)
```

### Mouse Tracking
```javascript
const mouse = { x: 0, y: 0 }

document.addEventListener('mousemove', (e) => {
  mouse.x = (e.clientX / window.innerWidth) - 0.5
  mouse.y = (e.clientY / window.innerHeight) - 0.5
})

// In animation loop
camera.position.x = mouse.x * 5
camera.position.y = mouse.y * 5
camera.lookAt(scene.position)
```

### Mobile Optimization
```javascript
const isMobile = window.innerWidth < 768

// Adjust quality based on device
const config = {
  particleCount: isMobile ? 150 : 500,
  waveComplexity: isMobile ? 64 : 256,
  pixelRatio: isMobile ? 1 : Math.min(window.devicePixelRatio, 2),
  enableShaders: !isMobile,
  enablePostProcessing: false
}
```

---

## PART 14: TAILWIND CSS SETUP

### Configuration
```javascript
// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A0E27',
        accent: '#00D4FF',
        'gradient-from': '#00D4FF',
        'gradient-to': '#A855F7',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'bounce-slow': 'bounce 3s infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 212, 255, 0.6)' }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
```

### Global Styles
```css
/* styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-white text-slate-900 font-sans;
  }

  html {
    scroll-behavior: smooth;
  }
}

@layer components {
  .btn-primary {
    @apply px-8 py-3 rounded-lg font-semibold text-white;
    @apply bg-gradient-to-r from-cyan-400 to-purple-600;
    @apply hover:shadow-lg hover:scale-105 transition-all duration-300;
  }

  .btn-secondary {
    @apply px-8 py-3 rounded-lg font-semibold;
    @apply border-2 border-white text-white;
    @apply hover:bg-white hover:text-slate-900 transition-all duration-300;
  }

  .gradient-text {
    @apply bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600;
    @apply bg-clip-text text-transparent;
  }

  .container-xl {
    @apply max-w-7xl mx-auto px-6 md:px-12;
  }
}
```

---

## PART 15: RESPONSIVE DESIGN

### Breakpoints (Tailwind Default)
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

### Mobile-First Approach
```
Default: Mobile styles (< 640px)
sm: Tablets (640px+)
md: Tablets/Small Desktops (768px+)
lg: Desktops (1024px+)
xl: Large Desktops (1280px+)

Example:
text-4xl md:text-5xl lg:text-6xl
px-4 md:px-8 lg:px-12
grid-cols-1 md:grid-cols-2 lg:grid-cols-4
```

### Responsive Component Examples
```jsx
// Navigation (responsive)
<nav className="hidden md:flex items-center gap-8">
  {/* Desktop menu */}
</nav>

<div className="md:hidden">
  {/* Mobile hamburger menu */}
</div>

// Grid (responsive)
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Cards */}
</div>

// Typography (responsive)
<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
  {/* Heading */}
</h1>
```

---

## PART 16: PERFORMANCE OPTIMIZATION

### Image Optimization
```
- Use WebP format with fallbacks
- Lazy loading: loading="lazy"
- Responsive images: srcset attribute
- Optimize before upload: TinyPNG, ImageOptim
- Use CDN for image delivery
```

### Code Splitting
```javascript
// Dynamic imports for route-based splitting
const About = lazy(() => import('./pages/About'))
const Portfolio = lazy(() => import('./pages/Portfolio'))

// Suspense boundary
<Suspense fallback={<LoadingSpinner />}>
  <About />
</Suspense>
```

### Three.js Optimization
```
- Geometry reuse
- Texture atlasing
- LOD (Level of Detail)
- Frustum culling
- Debounce window resize
- Limit particle count on mobile
```

### CSS & JS Minification
```bash
# Build for production
npm run build

# Vite automatically minifies and optimizes
```

### Performance Targets
```
Lighthouse Scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

Core Web Vitals:
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1
```

---

## PART 17: ACCESSIBILITY (WCAG 2.1 AA)

### Color Contrast
```
Text: 4.5:1 ratio (normal text)
Large text: 3:1 ratio (18px+, 14px weight-700+)
UI components: 3:1 ratio

Test: Use contrast checker tools
```

### Semantic HTML
```html
<!-- Good -->
<nav>...</nav>
<main>...</main>
<article>...</article>
<section>...</section>
<h1>, <h2>, <h3> hierarchy

<!-- Avoid -->
<div> for main content
<span> for buttons (use <button>)
```

### ARIA Labels
```html
<button aria-label="Close menu">×</button>
<input aria-label="Search" />
<div role="button" aria-label="Submit">Send</div>
<img alt="Description of image" />
```

### Keyboard Navigation
```
- Tab through interactive elements
- Enter/Space activate buttons
- Escape close modals/menus
- Arrow keys for sliders/carousels
- Focus indicators visible (ring or outline)
```

### Focus Management
```css
:focus {
  outline: 2px solid #A855F7;
  outline-offset: 2px;
}

/* Remove default outline only if replacing with custom */
:focus:not(:focus-visible) {
  outline: none;
}

:focus-visible {
  outline: 2px solid #A855F7;
}
```

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## PART 18: SETUP & INSTALLATION

### Frontend Setup
```bash
# Create React project with Vite
npm create vite@latest elevate-studio -- --template react

cd elevate-studio

# Install dependencies
npm install axios framer-motion three tailwindcss postcss autoprefixer react-router-dom lucide-react

# Initialize Tailwind
npx tailwindcss init -p

# Start dev server
npm run dev
```

### Backend Setup
```bash
mkdir elevate-studio-api
cd elevate-studio-api

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install Django
pip install django djangorestframework django-cors-headers python-decouple

# Email support
pip install django-anymail sendgrid celery redis

# Production
pip install gunicorn whitenoise dj-database-url psycopg2-binary

# Create project
django-admin startproject config .
python manage.py startapp inquiries

# Migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start server
python manage.py runserver
```

---

## PART 19: ENVIRONMENT VARIABLES

### Frontend (.env.local)
```
VITE_API_BASE_URL=http://localhost:8000
VITE_API_TIMEOUT=10000
```

### Backend (.env)
```
DEBUG=True
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///db.sqlite3
ALLOWED_HOSTS=localhost,127.0.0.1,yourdomain.com
SENDGRID_API_KEY=your-sendgrid-key
ADMIN_EMAIL=admin@elevatestudio.com
CORS_ALLOWED_ORIGINS=http://localhost:5173,https://elevatestudio.com
```

---

## PART 20: DEPLOYMENT

### Frontend Deployment (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### Backend Deployment (Railway/Render)
```bash
# Create Procfile
echo "web: gunicorn config.wsgi" > Procfile

# Create requirements.txt
pip freeze > requirements.txt

# Deploy with git
git push origin main
```

---

## PROJECT STRUCTURE

```
elevate-studio/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── Hero3DBackground.jsx
│   │   ├── Services.jsx
│   │   ├── Process.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Testimonials.jsx
│   │   ├── InquiryForm.jsx
│   │   ├── About.jsx
│   │   ├── FAQ.jsx
│   │   ├── Footer.jsx
│   │   ├── Toast.jsx
│   │   └── LoadingSpinner.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   ├── hooks/
│   │   ├── useFormValidation.js
│   │   ├── useIntersectionObserver.js
│   │   └── useScrollPosition.js
│   ├── utils/
│   │   ├── api.js
│   │   ├── validation.js
│   │   ├── constants.js
│   │   └── formatters.js
│   ├── styles/
│   │   ├── globals.css
│   │   ├── animations.css
│   │   └── tailwind.css
│   ├── App.jsx
│   └── main.jsx
├── public/
│   ├── logo.svg
│   └── favicon.ico
├── tailwind.config.js
├── vite.config.js
├── package.json
└── .env.local

elevate-studio-api/
├── config/
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── inquiries/
│   ├── models.py
│   ├── views.py
│   ├── serializers.py
│   ├── urls.py
│   └── admin.py
├── templates/
│   ├── admin_inquiry_email.html
│   └── client_confirmation_email.html
├── static/
│   └── (for production CSS/JS)
├── manage.py
├── requirements.txt
├── Procfile
└── .env
```

---

## SUCCESS CHECKLIST

- [ ] Navigation bar functional and responsive
- [ ] Hero section with Three.js background rendering
- [ ] All animations smooth at 60 FPS
- [ ] Services section with hover effects
- [ ] Process timeline animated
- [ ] Portfolio grid with filter functionality
- [ ] Testimonial carousel auto-rotating
- [ ] Inquiry form validation working
- [ ] Form submission to Django backend
- [ ] Email notifications sent to admin
- [ ] Client confirmation emails sent
- [ ] Responsive design on all devices
- [ ] Accessibility audit passed
- [ ] Performance targets met
- [ ] All external links working
- [ ] Mobile menu functional
- [ ] Three.js optimized for mobile
- [ ] No console errors
- [ ] SEO basics implemented
- [ ] Ready for production deployment

---

## FINAL NOTES

This is a complete, production-ready specification for building Elevate Studio's website. Every detail has been specified for seamless implementation in any modern frontend/backend framework.

**Key Features:**
✅ Advanced 3D graphics with Three.js
✅ Smooth animations with Framer Motion
✅ Beautiful responsive design with Tailwind CSS
✅ Django REST API backend
✅ Email notification system
✅ Form validation & error handling
✅ Accessibility compliant
✅ High performance optimized
✅ Mobile-friendly
✅ Production-ready architecture

**Timeline Estimate:**
- Frontend development: 2-3 weeks
- Backend development: 1-2 weeks
- Integration & testing: 1 week
- Deployment & polish: 3-5 days
- Total: 4-5 weeks for a team of 2-3 developers

**Technologies Used:**
- React + Vite
- Three.js (3D graphics)
- Framer Motion (animations)
- Tailwind CSS (styling)
- Django + DRF (backend)
- PostgreSQL (database)
- SendGrid (email service)

Let's build something amazing! 🚀
```

---

Now let me save this to a file for you:
<function_calls>
<invoke name="present_files">
<parameter name="filepaths">["/home/claude/elevate_studio_antigravity_prompt.md"]