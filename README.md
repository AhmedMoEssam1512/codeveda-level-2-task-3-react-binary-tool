# 🔢 Binary Tools App

**Internship:** Codveda Technologies – Web Development Internship  
**Task:** Level 2 (Intermediate) – Task 3: Introduction to Front-End Frameworks (React)  
**Intern:** Ahmed Mohamed Essam Ahmed  
**Offer ID:** CV/AI/64764  
**Status:** ✅ Completed

---

## 📖 Project Overview

A fully functional **Binary Tools Web Application** built with **React**. This app provides two essential tools for developers and students working with binary numbers:

1.  **Binary Converter** – Convert between Binary, Decimal, and Hexadecimal number systems in real-time.
2.  **Binary Calculator** – Perform arithmetic operations (Addition, Subtraction, Multiplication, Division) on binary numbers.

This project demonstrates proficiency in **React fundamentals** including components, state management (`useState`), side effects (`useEffect`), conditional rendering, and React Router for navigation.

This project fulfills the **Level 2 Task 3** requirements of the Codveda Technologies Web Development Internship.

---

## 🎯 Internship Objectives Met

| Requirement                                 | Implementation in This Project                                  |
| :------------------------------------------ | :-------------------------------------------------------------- |
| **Set up a project using create-react-app** | Project initialized with Create React App                       |
| **Understand components**                   | Multiple functional components (Landing, Calculator, Converter) |
| **Understand props**                        | Component-based architecture with reusable UI elements          |
| **Understand state management**             | `useState` hook for managing inputs, results, and errors        |
| **Create a component-based app**            | Two fully functional tools with separate routes                 |
| **Routing**                                 | React Router DOM for navigation between pages                   |

---

## ✨ Features

### 🔢 Binary Converter

- ✅ **Binary → Decimal** – Convert binary numbers to decimal
- ✅ **Decimal → Binary** – Convert decimal numbers to binary
- ✅ **Binary → Hexadecimal** – Convert binary to hex (base 16)
- ✅ **Hexadecimal → Binary** – Convert hex to binary
- ✅ **Real-time Conversion** – Results update as you type
- ✅ **Input Validation** – Error messages for invalid inputs

### 🧮 Binary Calculator

- ✅ **Addition (+)** – Add two binary numbers
- ✅ **Subtraction (−)** – Subtract binary numbers
- ✅ **Multiplication (×)** – Multiply binary numbers
- ✅ **Division (÷)** – Divide binary numbers (integer division)
- ✅ **Dual Result Display** – Shows both decimal and binary results
- ✅ **Clear All Button** – Reset all inputs and results
- ✅ **Input Validation** – Ensures only valid binary numbers (0s and 1s)

### 🎨 User Experience

- 🎨 **Modern UI** – Clean design with gradient backgrounds and card layouts
- 📱 **Responsive** – Works perfectly on mobile, tablet, and desktop
- 🔄 **Real-time Updates** – No need to press calculate button
- ⚠️ **Error Handling** – Clear error messages for invalid inputs
- **Easy Navigation** – Back button to return to landing page

---

## 🛠️ Tech Stack

| Technology            | Purpose                                                |
| :-------------------- | :----------------------------------------------------- |
| **React 18**          | Frontend framework                                     |
| **React Router DOM**  | Client-side routing and navigation                     |
| **HTML5**             | Semantic structure                                     |
| **CSS3**              | Custom styling with gradients, flexbox, and animations |
| **JavaScript (ES6+)** | Component logic, state management, conversions         |
| **create-react-app**  | Project setup and build configuration                  |
| **Git & GitHub**      | Version control and repository hosting                 |

---

## 📁 Project Structure

```
codeveda-level-2-task-3-react-binary-tool/
│
├── public/
│   ├── index.html          # Main HTML file
│   ├── favicon.ico         # Browser tab icon
│   └── ...
│
├── src/
│   ├── components/
│   │   ├── Landing.jsx     # Landing page with 2 tool cards
│   │   ├── Calculator.jsx  # Binary calculator component
│   │   └── Converter.jsx   # Binary converter component
│   ├── App.js              # Main app with routing configuration
│   ├── App.css             # Main stylesheet
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
│
├── package.json            # Dependencies and scripts
├── README.md               # Project documentation
└── .gitignore              # Git ignore rules
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** installed (v14 or higher)
- **npm** (comes with Node.js)
- **Git** (optional, for cloning)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/ahmed-essam-6054352b4/Codveda-Level2-Task3-Binary-Tools.git
   ```

2. **Navigate to the project folder**

   ```bash
   cd Codveda-Level2-Task3-Binary-Tools
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Start the development server**

   ```bash
   npm start
   ```

5. **Open in browser**
   - Navigate to `http://localhost:3000`

---

## 🎥 How to Use

### **Binary Converter**

1. Click the **Converter** card on the landing page
2. Enter a number in the input field
3. Select the conversion type from the dropdown
4. View the result instantly (updates as you type)
5. Click **← Back** to return to landing page

### **Binary Calculator**

1. Click the **Calculator** card on the landing page
2. Enter the first binary number
3. Select an operation (+, −, ×, ÷)
4. Enter the second binary number
5. View both decimal and binary results
6. Click **🗑️ Clear All** to reset
7. Click **← Back** to return to landing page

---

## 📸 Screenshots

### Landing Page

```
┌─────────────────────────────────────┐
│      🔢 Binary Tools App            │
│   Level 2 Task 3 - Codveda          │
├─────────────────────────────────────┤
│   ┌──────────┐    ┌──────────┐     │
│   │  🧮      │    │  🔢      │     │
│   │CALCULATOR│    │CONVERTER │     │
│   │          │    │          │     │
│   │[Launch]  │    │[Launch]  │     │
│   └──────────┘    └──────────┘     │
└─────────────────────────────────────┘
```

### Converter Page

- Input field for numbers
- Dropdown for conversion type
- Real-time result display
- Error validation messages

### Calculator Page

- Two input fields for binary numbers
- Four operation buttons (+, −, ×, ÷)
- Clear all button
- Dual result display (Decimal & Binary)

---

## 🧪 Testing Checklist

| Feature        | Test Case               | Expected Result                    |
| :------------- | :---------------------- | :--------------------------------- |
| **Converter**  | Binary `1010` → Decimal | `10` ✅                            |
| **Converter**  | Decimal `10` → Binary   | `1010` ✅                          |
| **Converter**  | Binary `1111` → Hex     | `F` ✅                             |
| **Converter**  | Hex `F` → Binary        | `1111` ✅                          |
| **Converter**  | Invalid input `102`     | Error message ✅                   |
| **Calculator** | `1010` + `0011`         | `13` (Decimal), `1101` (Binary) ✅ |
| **Calculator** | `1010` − `0011`         | `7` (Decimal), `111` (Binary) ✅   |
| **Calculator** | `10` × `10`             | `4` (Decimal), `100` (Binary) ✅   |
| **Calculator** | `1010` ÷ `0010`         | `5` (Decimal), `101` (Binary) ✅   |
| **Calculator** | Divide by `0`           | Error message ✅                   |
| **Calculator** | Invalid input `102`     | Error message ✅                   |
| **Navigation** | Back button             | Returns to landing page ✅         |
| **Responsive** | Mobile view             | Cards stack vertically ✅          |

---

## 📬 Contact & Links

- **LinkedIn:** [linkedin.com/in/ahmed-essam-6054352b4](https://www.linkedin.com/in/ahmed-essam-6054352b4)
- **Email:** [ahmedmohamedessam2005@gmail.com](mailto:ahmedmohamedessam2005@gmail.com)
- **Company:** [Codveda Technologies](https://www.codveda.com)
- **Internship Hub:** [Codveda-Internship-2026](https://github.com/ahmed-essam-6054352b4/Codveda-Internship-2026)

---

## 🏷️ Internship Hashtags

`#CodvedaJourney` `#CodvedaExperience` `#FutureWithCodveda` `#CodvedaAchievements` `#CodvedaProjects` `#React` `#JavaScript` `#FrontEnd` `#WebDevelopment` `#BinaryCalculator` `#Internship` `#CreateReactApp` `#ReactRouter`

---

## 📄 License

This project is created as part of the **Codveda Technologies Web Development Internship** program.  
© 2026 Ahmed Mohamed Essam Ahmed.

---

## 🙏 Acknowledgments

- **Codveda Technologies** – For the structured internship program and learning opportunities
- **React Documentation** – For excellent learning resources
- **Create React App** – For the easy project setup
