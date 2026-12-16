import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { careerData } from '../data/careerData';

describe('AIMentor', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('renders career-specific header, initial greeting, and quick sample questions', async () => {
    const { default: AIMentor } = await import('../components/mentor/AIMentor');
    render(<AIMentor career={careerData[0]} />);

    expect(screen.getByText('Software Engineer AI Mentor')).toBeInTheDocument();
    expect(
      screen.getByText(/Hello! I am your AI Career Mentor for Software Engineer/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'How do I prepare for technical interviews?' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'What projects should I build to get hired?' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'What skills are most important for freshers?' })
    ).toBeInTheDocument();
  });

  it('shows missing API key warning when unconfigured and displays Gemini API reply when configured', async () => {
    const user = userEvent.setup();

    vi.stubEnv('VITE_GEMINI_API_KEY', '');
    vi.resetModules();
    const { default: AIMentorNoKey } = await import('../components/mentor/AIMentor');

    const { unmount } = render(<AIMentorNoKey career={null} />);

    await user.type(screen.getByPlaceholderText(/Ask anything about your career/i), 'How do I start?');
    await user.click(screen.getByRole('button', { name: /Send/i }));

    expect(await screen.findByText(/Gemini API key is missing/i)).toBeInTheDocument();
    unmount();

    vi.stubEnv('VITE_GEMINI_API_KEY', 'mock-gemini-key');
    vi.resetModules();
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [{ text: 'Build full-stack projects and practice DSA daily.' }],
            },
          },
        ],
      }),
    });

    const { default: AIMentorWithKey } = await import('../components/mentor/AIMentor');
    render(<AIMentorWithKey career={careerData[0]} />);

    await user.click(
      screen.getByRole('button', { name: 'What projects should I build to get hired?' })
    );

    await waitFor(() => {
      expect(
        screen.getByText('Build full-stack projects and practice DSA daily.')
      ).toBeInTheDocument();
    });
  });

  it('prevents empty submissions and handles Gemini API network errors gracefully', async () => {
    const user = userEvent.setup();
    vi.stubEnv('VITE_GEMINI_API_KEY', 'mock-gemini-key');
    vi.resetModules();
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'));

    const { default: AIMentor } = await import('../components/mentor/AIMentor');
    render(<AIMentor career={null} />);

    const sendBtn = screen.getByRole('button', { name: /Send/i });
    const input = screen.getByPlaceholderText(/Ask anything about your career/i);

    expect(sendBtn).toBeDisabled();
    await user.type(input, '   ');
    expect(sendBtn).toBeDisabled();

    await user.clear(input);
    await user.type(input, 'What skills matter most?');
    expect(sendBtn).toBeEnabled();

    await user.click(sendBtn);

    expect(
      await screen.findByText(/Error connecting to Gemini API: Network down/i)
    ).toBeInTheDocument();
  });
});
