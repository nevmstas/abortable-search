# 🔍 Abortable Search

Real-time search application built with Next.js that demonstrates advanced request cancellation patterns and debounced search functionality.

## Features

- Real-time Search: Instant search results as you type
- Request Cancellation: Automatically cancels previous requests when new ones are made
- Debounced Input: Reduces API calls with intelligent debouncing (300ms default)
- URL Synchronization: Search queries are synced with browser URL for shareable links
- Error Handling: Graceful error states with user-friendly messages
- Loading States: Visual feedback during search operations
- Mock Database: Built-in mock data for testing and demonstration

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📸 Screenshot

<img src="./screenshot.png" alt="Abortable Search Interface" width="600" height="400" />

*Real-time search with request cancellation and debounced input*

### Key Features Explained

#### 1. Request Cancellation
The app implements a sophisticated request cancellation system:

```typescript
// Each new request gets a unique ID
const { id, signal } = nextController();

// Only the latest request updates the UI
if (isLatest(id)) {
  setResults(data.items);
}
```

#### 2. URL Synchronization
Search queries are automatically synced with the browser URL:

```typescript
// URL updates: /search?q=react
// Back/forward navigation works seamlessly
```

### Project Structure

```
src/
├── app/                 # Next.js app router
├── components/         # Reusable UI components
│   ├── atoms/         # Basic building blocks
│   ├── molecules/     # Simple combinations
│   ├── organisms/     # Complex components
|   └── templates/     # templates that can provide seo data
├── hooks/             # Custom React hooks
├── lib/               # Utility functions
└── types/             # TypeScript definitions
```

### Key Files related to test assignment

- `src/hooks/use-search.ts` - Main search logic
- `src/hooks/use-abortable-request.ts` - Request cancellation

---

### Manual Testing

1. **Basic Search Flow**:
   - Type "game" in the search box
   - Watch results appear after 300ms delay
   - Verify loading spinner shows during search

2. **Request Cancellation**:
   - Type "game" quickly, then immediately type "strategy"
   - Check browser Network tab - only the "strategy" request should complete
   - Verify no race conditions in results

3. **URL Synchronization**:
   - Search for "rpg"
   - Copy the URL and open in new tab
   - Verify search query and results are preserved


## TanStack Query Implementation

Here's how to implement the same abortable search logic using TanStack Query:

### Custom Hook with TanStack Query

```typescript
// src/hooks/useSearchQuery.ts
import { useQuery } from '@tanstack/react-query';
import { useDebouncedValue } from './use-debounce-value';
import { fetchSearch } from '@/lib/searchClient';

export const useSearchQuery = (query: string, debounceMs = 300) => {
  const debouncedQuery = useDebouncedValue(query, debounceMs);
  
  const {
    data,
    isLoading,
    error,
    isFetching,
  } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: ({ signal }) => fetchSearch(debouncedQuery, { signal }),
    enabled: debouncedQuery.trim().length > 0,
    staleTime: 0, // Always refetch for search
  });

  return {
    query: debouncedQuery,
    results: data?.items || [],
    loading: isLoading || isFetching,
    error: error?.message || null,
  };
};
```

**Happy Searching! ;)**
