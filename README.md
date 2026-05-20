# Zentek Enterprises

This is the Zentek Enterprises project containing a React (Vite) frontend and a Motoko backend.

## Prerequisites

- **Node.js**: `>= 16.0.0`
- **pnpm**: `>= 7.0.0`

## Getting Started

### 1. Install Dependencies

In the root directory of the project, run the following command to install all necessary dependencies across the workspaces:

```bash
pnpm install
```

### 2. Run the Frontend locally

To start the local development server for the frontend, you can navigate to the frontend directory and start it:

```bash
cd src/frontend
pnpm dev
```

Alternatively, you can start it directly from the root using pnpm's filter:

```bash
pnpm -F @caffeine/template-frontend dev
```

The frontend will typically run at `http://localhost:5173/`.

### 3. Build for Production

To build the frontend, run:

```bash
pnpm build
```

There is also a `build.sh` script in the root directory that builds both the Vite frontend and the Motoko backend using the `moc` compiler. (Note: `build.sh` is configured for a specific Ubuntu environment path for the Motoko compiler).

### 4. Code Quality & Linting

You can run typechecks and lint the codebase (using Biome and TypeScript) by running:

```bash
pnpm check
```

To automatically fix linting issues:

```bash
pnpm fix
```

## Project Structure

- **`src/frontend/`**: The frontend application powered by React, Vite, Tailwind CSS, and Three.js.
- **`src/backend/`**: The backend smart contract logic written in Motoko (`main.mo`).
- **`scripts/`**: Assorted utility scripts for build steps (e.g., pruning and resizing images).
