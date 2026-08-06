# Project Rules & Standards - Stryk

This document outlines the strict coding and design standards for the Stryk project. All developers and AI agents must adhere to these rules.

## 1. Tech Stack
- **State Management**: Only `zustand` is allowed.
- **Form Handling**: Only `react-hook-form` is allowed.
- **Validation**: Only `zod` is allowed.
- **Styling**: Only `nativewind` (Tailwind CSS for React Native) is used.
- **HTTP Client**: Only `axios` is allowed.
- **Icons**: Only `lucide-react-native` icons.
    - Standard Size: **18px**.
    - Max Size: **20px**.
- **Responsive Sizing**: `react-native-size-matters` is required for all font sizes and critical dimensions across the entire app.

## 2. Folder Structure
- **Common Folder (`stryk/common/`)**: All global and reusable components, hooks, utils, and constants must be placed here.
- **Features Folder (`stryk/features/`)**: Only feature-specific screens, components, hooks, and stores should reside here. Never put global reusable logic inside a feature folder.

## 3. UI Standards & Dimensions
- **Button Height**: Standard button height is strictly **45px**.
- **Bottom Sheet**: Must have zero gap at the bottom. Use `useSafeAreaInsets` to handle bottom padding correctly on devices with notches.
- **Radius**: Standard border radius for cards and buttons is **12px** to **16px**.

## 4. Hybrid Design System (V2)
Based on the latest "Hybrid Design System" specifications:

### Colors
- **Main Background**: `#F7F4F2` (Warm Off-white)
- **Primary Accent**: `#BBAEA5` (Tan)
- **Soft Accent**: `#ECE7E1` (Beige)
- **Muted Accent**: `#DBD4CE` (Grey-Tan)
- **Primary Text**: `#0B0B0B` (Black)
- **Secondary Text**: `#6B6B6B` (Grey)
- **Border**: `#E5E5E5` (Light Grey)
- **Card Background**: `#FFFFFF` (Pure White)

### Typography
Apply using `moderateScale` (ms) from `react-native-size-matters`:
- **H1**: Inter Bold (700) (Tracking -0.5)
- **H2**: Inter SemiBold (600)
- **Body**: Inter Regular (400)
- **Buttons / Labels**: Inter Medium (500)
- **Font Family**: **Inter** only. All new screens and updated existing screens must adhere strictly to these Inter typography mappings.

### Spacing (8px Grid System)
- **Small**: 8px (`3` units or custom)
- **Medium/Component**: 16px (`4` units or `px-4`)
- **Section**: 24px (`6` units or `mt-6`)
- **Page**: 32px (`8` units or `px-8`)
- **STRICT SPACING RULE**: Maximum spacing between sections in modals or screens must NOT exceed **16px (`4` units)**. Avoid excessive whitespace.
- **BLACK BUTTON RULE**: Every Black background button (`bg-black` or `bg-[#0B0B0B]`) MUST ALWAYS have White text (`text-white`) for accessibility and contrast. Do not forget this.

### Components
- **Cards**:
    - Border Radius: **STRICTLY 16px** (`rounded-2xl`). All cards in the app must use this.
    - Shadow: **STRICTLY NO SHADOWS ALLOWED ANYWHERE IN THE APP**. This applies to cards, buttons, headers, and all other components. Use borders (`border border-border-color`) and subtle background contrasts only.
    - Content: Clean hierarchy, balanced padding.
- **Chips (Categories)**:
    - Rounded-full (pill shape).
    - Selected: `#BBAEA5` background with White text.
    - Unselected: White background with `#0B0B0B` text and `#E5E5E5` border.
- **Search Bar**:
    - White background, `rounded-xl`, subtle border.

### Formatting
- **Date Formatting**: Always `08 Apr 2026`.
- **UI Feedback**: Use `Toast` (react-native-toast-message). NEVER use `Alert.alert`.
- **Empty States**:
    - Use the common `EmptyState` component for all empty list scenarios.
    - Title: **18px Semibold**, Message: **14px Regular**.
    - Must be used for both initial empty lists and "No results found" search states.

## 3. Architecture & Folder Structure
- `features/`: Business logic, hooks, types.
- `app/`: Routing and Layouts.
- `common/`: Reusable components and hooks.
- **Strict Rule**: All business logic must reside inside `hooks/`.
- **Strict Rule**: Always prefer `Typography`, `IconButton`, etc., over raw RN components.

## 4. Application Flow
1. Auth -> 2. Service Selection -> 3. Home (Tabs) -> 4. Details -> 5. Booking -> 6. Finalization.

## 5. Security Standards
To protect the platform and user data, all input handling must adhere to strict security protocols.

### SQL Injection Prevention
- **Parameterized Queries**: Always use **Prisma's** built-in query methods (e.g., `findUnique`, `update`, `create`). These automatically parameterize inputs, preventing SQL injection.
- **No Raw Queries**: Avoid `prisma.$queryRaw` unless absolutely necessary.

### XSS (Cross-Site Scripting) Prevention
- **Proactive Prevention**: Malicious characters (e.g., `<`, `>`, `script`) MUST be blocked or sanitized immediately during user input on the frontend.
- **Input Sanitization**: All user-generated text inputs (names, bios, descriptions, etc.) MUST be sanitized on the backend using the `sanitizeObject` utility before being saved to the database.
- **HTML Stripping**: All plain text fields must have HTML tags stripped completely to prevent script injection.
- **Strict Validation**: Use Zod on both frontend and backend to enforce safe character sets and prevent oversized payloads.
