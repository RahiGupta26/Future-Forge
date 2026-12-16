import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import bookmarksReducer from '../store/slices/bookmarksSlice';
import CareersPage from '../pages/CareersPage';
import CareerCard from '../components/careers/CareerCard';
import { careerData } from '../data/careerData';

function renderWithStore(ui) {
  const store = configureStore({
    reducer: {
      bookmarks: bookmarksReducer,
    },
  });

  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter>{ui}</MemoryRouter>
      </Provider>
    ),
  };
}

function getResultsCounter() {
  return screen.getByText((_content, node) => {
    return (
      node?.tagName === 'DIV' &&
      /^Showing\s+\d+/.test(node.textContent?.trim() || '')
    );
  });
}

describe('Careers Module', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders paginated career tracks, filters by category and search query, and resets empty state', async () => {
    const user = userEvent.setup();
    renderWithStore(<CareersPage />);

    expect(screen.getByText('Software Engineer')).toBeInTheDocument();
    expect(getResultsCounter()).toHaveTextContent('Showing 1–6 of 14 careers');

    await user.click(screen.getByRole('button', { name: 'Page 2' }));
    expect(getResultsCounter()).toHaveTextContent('Showing 7–12 of 14 careers');

    await user.click(screen.getByRole('button', { name: 'Data & AI' }));
    expect(screen.getByText('Data Scientist')).toBeInTheDocument();
    expect(screen.queryByText('Software Engineer')).not.toBeInTheDocument();
    expect(getResultsCounter()).toHaveTextContent('Showing 1–4 of 4 careers');

    await user.click(screen.getByRole('button', { name: 'All' }));
    const searchInput = screen.getByPlaceholderText(/Search by career title/i);
    await user.type(searchInput, 'nonexistent-role-xyz');

    expect(screen.getByText(/No careers matched your search/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reset Filters/i }));
    expect(getResultsCounter()).toHaveTextContent('Showing 1–6 of 14 careers');
  });

  it('toggles Redux bookmark state on CareerCard and updates store items', async () => {
    const user = userEvent.setup();
    const { store } = renderWithStore(<CareersPage />);

    const saveButtons = screen.getAllByRole('button', { name: 'Save career' });
    await user.click(saveButtons[0]);

    expect(store.getState().bookmarks.items).toHaveLength(1);
    expect(store.getState().bookmarks.items[0].id).toBe('software-engineer');

    const removeBtn = screen.getByRole('button', { name: 'Remove from saved' });
    await user.click(removeBtn);

    expect(store.getState().bookmarks.items).toHaveLength(0);
  });

  it('renders CareerCard simulation link and truncated skills preview badge', () => {
    renderWithStore(<CareerCard career={careerData[0]} />);

    const ctaLink = screen.getByRole('link', { name: /Start Simulation/i });
    expect(ctaLink).toHaveAttribute('href', '/careers/software-engineer');
    expect(screen.getByText('JavaScript / TypeScript')).toBeInTheDocument();
    expect(screen.getByText('React / Angular / Vue')).toBeInTheDocument();
    expect(screen.getByText('Node.js / Python')).toBeInTheDocument();
    expect(screen.getByText(`+${careerData[0].skills.length - 3} more`)).toBeInTheDocument();
  });
});
