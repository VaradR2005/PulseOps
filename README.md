## Getting Started

### Prerequisites
- Node.js (v18 or later recommended)
- npm

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd PulseOps
```

### 3. Install all dependencies

Run this command once after cloning:

```bash
npm run setup
```

This installs the dependencies for the root project, backend and frontend.

### 4. Start the application

**Run the entire application using just ONE command:**

```bash
npm run dev
```

This automatically starts:

- **Backend:** Express API at http://localhost:5000
- **Frontend:** React dashboard at http://localhost:5174

No need to open separate terminals or start the applications individually.

### 5. Run tests

To execute the backend data-processing tests:

```bash
npm test
```
