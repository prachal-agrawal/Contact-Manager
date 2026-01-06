# Contact Manager

A modern, responsive Contact Manager application built with React, TypeScript, and Redux Toolkit. This application allows users to manage their contacts with features like adding, editing, deleting, searching, and bulk operations.

## Features

- **Display Contacts**: View all contacts in a clean table format with Name, Contact, Email, and Address
- **Add Contact**: Add new contacts with a comprehensive form including validation
- **Edit Contact**: Update existing contact information via a pre-filled modal
- **Delete Contact**: Remove individual contacts with confirmation dialog
- **Bulk Delete**: Select multiple contacts and delete them at once
- **Search**: Real-time search functionality across name, email, contact number, state, and address
- **Local Storage**: All contacts are automatically persisted to browser's localStorage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 14.0 or higher)
- **npm** (version 6.0 or higher) or **yarn**

You can check your versions by running:

```bash
node --version
npm --version
```

## Installation & Run Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd contact-manager
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:

- React 19.2.3
- TypeScript 4.9.5
- Redux Toolkit 2.11.2
- React Redux 9.2.0
- And other development dependencies

### 3. Start the Development Server

```bash
npm start
```

The application will automatically open in your browser at [http://localhost:3000](http://localhost:3000).

If the browser doesn't open automatically, you can manually navigate to the URL.

### 4. Build for Production

To create a production build:

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### 5. Run Tests

```bash
npm test
```

Launches the test runner in interactive watch mode.

## Project Structure

```
contact-manager/
├── public/                 # Static files
├── src/
│   ├── app/               # Redux store configuration
│   ├── assets/             # Images and static assets
│   ├── components/         # React components
│   │   ├── ConfirmDialog.tsx
│   │   ├── ContactItem.tsx
│   │   ├── ContactList.tsx
│   │   ├── ContactModal.tsx
│   │   └── SearchBar.tsx
│   ├── features/           # Redux slices and feature logic
│   │   └── contacts/
│   ├── styles/             # CSS files
│   │   ├── common.css
│   │   ├── list.css
│   │   └── modal.css
│   ├── App.tsx             # Main application component
│   ├── App.css             # Main application styles
│   ├── index.tsx           # Application entry point
│   └── index.css           # Global styles
├── package.json
└── README.md
```

## Assumptions & Known Limitations

### Assumptions

1. **Browser Support**: The application assumes modern browser support with localStorage API available
2. **Data Format**: Contact phone numbers are expected to be numeric (digits only)
3. **Email Validation**: Standard email format validation is applied (format: user@domain.com)
4. **PinCode Format**: Indian pinCode format is assumed (6 digits)
5. **State Selection**: Only Indian states are available in the dropdown
6. **Local Storage**: Data persistence relies on browser's localStorage (limited to ~5-10MB depending on browser)
7. **Sample Data**: The application initializes with 7 sample contacts on first load

### Known Limitations

1. **No Backend Integration**:

   - The application is purely frontend-based
   - All data is stored in browser's localStorage
   - Data is not synced across devices or browsers

2. **Storage Limitations**:

   - localStorage has size limitations (~5-10MB)
   - Data is browser-specific and will be lost if browser data is cleared
   - No cloud backup or sync functionality

3. **Search Functionality**:

   - Search is case-insensitive but limited to name and email fields in the current implementation
   - Advanced search filters (by date, category, etc.) are not available

4. **Validation**:

   - Phone number validation only checks for digits (no format validation)
   - No duplicate contact detection
   - No phone number or email uniqueness checks

5. **Responsive Design**:

   - While responsive, the application is optimized primarily for desktop view
   - Mobile experience may require horizontal scrolling for the table on very small screens

6. **No Export/Import**:

   - No functionality to export contacts to CSV/JSON
   - No import functionality for bulk contact addition

7. **No Contact Groups/Categories**:

   - All contacts are stored in a flat list
   - No grouping or categorization features

8. **Browser Compatibility**:
   - Requires modern browsers with ES6+ support
   - Some features may not work in older browsers (IE11 and below)

## Screenshots
Kindly refer screenshots folder on root level
Path: /Users/prachalagrawal/Documents/OfBusiness/contact-manager/screenshots

## Technologies Used

- **React 19.2.3**: UI library
- **TypeScript 4.9.5**: Type-safe JavaScript
- **Redux Toolkit 2.11.2**: State management
- **React Redux 9.2.0**: React bindings for Redux
- **Custom CSS**: Styling (no UI libraries like Material-UI or Tailwind)

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm test`: Launches the test runner
- `npm run build`: Builds the app for production
- `npm run eject`: Ejects from Create React App (one-way operation)

## Contributing

This is a project submission. For any questions or issues, please refer to the project requirements or contact the development team.

## License

This project is private and intended for evaluation purposes.

---

**Built with using React, TypeScript, and Redux Toolkit**
 