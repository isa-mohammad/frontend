# Frontend Lesson 1: React Performance & Architecture

## Overview
For a mid-level React position, interviewers want to see that you understand how React renders under the hood, how to optimize performance, and how to structure a scalable application. The job requirements emphasize "Frontend performance optimization" and "clean, maintainable code."

## 1. Project Initialization (Vite + React + TS)
Standard practice is to use Vite instead of Create React App for performance and speed.

```bash
npx create-vite@latest . --template react-ts
npm install
```

## 2. Directory Structure
A scalable frontend structure:
```
frontend/
├── src/
│   ├── assets/       # Static files (images, icons)
│   ├── components/   # Reusable UI components (Buttons, Modals)
│   ├── features/     # Feature-based modules (e.g., auth, dashboard)
│   ├── hooks/        # Custom React hooks (useAuth, useFetch)
│   ├── pages/        # Route components
│   ├── services/     # API call functions
│   ├── store/        # Global state (Zustand/Redux)
│   ├── utils/        # Helper functions
│   ├── App.tsx
│   └── main.tsx
```

## 3. Performance Optimization Techniques
### A. `React.memo`
Prevents a component from re-rendering if its props haven't changed. Ideal for list items and pure presentational components.

```typescript
import React, { memo, useCallback } from 'react';

// Memoized child component
const HobbyCard = memo(({ hobby, onEdit }) => {
  console.log('HobbyCard rendered:', hobby.name);
  return (
    <div onClick={() => onEdit(hobby)}>
      {hobby.name}
    </div>
  );
});

// Parent component providing stable callbacks
const Dashboard = () => {
  const handleEdit = useCallback((hobby) => {
    console.log('Editing:', hobby.name);
  }, []);

  return <HobbyCard hobby={someHobby} onEdit={handleEdit} />;
};
```

### B. `useMemo` & `useCallback`
- **`useMemo`**: Caches the result of an expensive calculation.
- **`useCallback`**: Caches a function definition between renders.

```typescript
import { useState, useMemo, useCallback } from 'react';

const TaskList = ({ tasks }) => {
  const [filter, setFilter] = useState('all');

  // Expensive calculation cached
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => task.status === filter);
  }, [tasks, filter]);

  // Function cached so child components don't re-render unnecessarily
  const handleComplete = useCallback((taskId) => {
    console.log(`Task ${taskId} completed`);
  }, []);

  return (
    // ... render logic
  );
};
```

## 🎯 Practical Challenge
**Your Task:**
1. Initialize a React Vite project with TypeScript in this `frontend` directory.
2. Build a simple "Task Manager" component.
3. Introduce an intentional performance bottleneck (e.g., a heavy loop computing task statistics) and optimize it using `useMemo`.
4. Create a child component (`TaskCard`) and use `React.memo` and `useCallback` to prevent it from re-rendering when typing into a search input on the parent component.

*Try implementing this and let me know when you want to review the code or if you need hints!*
