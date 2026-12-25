# 🛒 Shopping Cart - Redux Toolkit

A simple and responsive e-commerce application built with **React.js** and **Tailwind CSS**. This project simulates a real-world shopping experience, allowing users to browse products, manage their shopping cart, and complete a simulated checkout process.

🔗 [**Live Demo**](https://shopping-cart-redux-toolkit-five.vercel.app/)

---

## ✨ Features

- Browse and view products fetched from Fake Store API.
- Search and filter products.
- View detailed product information.
- Add and remove products from the shopping cart.
- Increase and decrease product quantities.
- Persist shopping cart data using Local Storage.
- Manage application state using Redux Toolkit.
- Simulated checkout process.
- Display success and error notifications.
- Loading indicators while fetching data.
- Responsive design for different screen sizes.
- Client-side navigation using React Router DOM.

## 🛠️ Technologies Used

| Technology           | Description                          |
| -------------------- | ------------------------------------ |
| React.js             | Building the user interface          |
| Tailwind CSS         | Styling and responsive design        |
| Redux Toolkit        | Global state management              |
| React-Redux          | Connecting React components to Redux |
| React Router DOM     | Client-side routing                  |
| Axios                | Making HTTP requests                 |
| Local Storage        | Persisting shopping cart data        |
| React Hot Toast      | Displaying notifications             |
| React Loader Spinner | Loading indicators                   |

## 📦 API

This project uses [**Fake Store API**](https://fakestoreapi.com/) to fetch product information.

> **Note:** Due to internet restrictions and connectivity issues in Iran, the Fake Store API may not work properly with some Iranian internet service providers. As a result, products may fail to load in certain network environments.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Mohammad-Naderi85/Shopping-Cart-Redux-Toolkit.git
```

**2. Navigate to the project directory**

```bash
cd Shopping-Cart-Redux-Toolkit
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

## 🛍️ Shopping Cart & State Management

The shopping cart is managed using **Redux Toolkit** and **React-Redux**.

Redux Toolkit provides a centralized store for managing application state, while React-Redux connects React components to the Redux store using hooks such as `useSelector` and `useDispatch`.

Cart data is stored in the browser's Local Storage, allowing users to keep their selected products even after refreshing the page or reopening the application.

The checkout functionality is simulated and does not involve real payments or payment gateway integration.

---

## Developed By Mohammad 💙