# Custom Form Component

This project was built with **React**, **TypeScript**, **Redux Toolkit**, and **Vite**.  
It demonstrates a dynamic form component that renders fields based on a schema and manages state in Redux.

## Features
- Dynamic form generated from a schema
- Supports multiple field types: input, checkbox, select, textarea
- State is stored in Redux and updates in real time

## Project Structure
- src/components/CustomForm/ – form and field components
- src/pages/FormPage.tsx – page that renders the form
- src/store/ – Redux store and slice for form state
- src/types/form.ts – form types and input mapping
- src/data/formSchema.ts – example schema used to render fields
- src/tests/ – basic tests for CustomForm

## Getting Started
1. Install dependencies:
   npm install
2. Run the development server:
   npm run dev
3. Open http://localhost:5173 to view the app
4. Run tests:
   npm run test