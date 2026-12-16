import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ResumeAnalyzer from '../components/resume/ResumeAnalyzer';
import { careerData } from '../data/careerData';

const softwareEngineer = careerData[0];

describe('ResumeAnalyzer', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders initial placeholder and enables analyze button only after resume text is entered', async () => {
    const user = userEvent.setup();
    render(<ResumeAnalyzer career={softwareEngineer} />);

    expect(
      screen.getByText(/Enter your resume or link your GitHub profile above/i)
    ).toBeInTheDocument();

    const analyzeBtn = screen.getByRole('button', { name: /Analyze Resume Score/i });
    expect(analyzeBtn).toBeDisabled();

    const textarea = screen.getByPlaceholderText(/Paste your resume text here/i);
    await user.type(textarea, 'JavaScript and React experience');

    expect(analyzeBtn).toBeEnabled();
  });

  it('analyzes resume text and displays matched skills, missing skills, score, and recommendations', async () => {
    const user = userEvent.setup();
    render(<ResumeAnalyzer career={softwareEngineer} />);

    const textarea = screen.getByPlaceholderText(/Paste your resume text here/i);
    await user.type(textarea, 'Proficient in JavaScript, React, SQL and built a web project.');

    await user.click(screen.getByRole('button', { name: /Analyze Resume Score/i }));

    expect(
      await screen.findByText(/Role Fit Score/i, {}, { timeout: 3500 })
    ).toBeInTheDocument();
    expect(screen.getByText(/Matched Skills/i)).toBeInTheDocument();
    expect(screen.getByText('JavaScript / TypeScript')).toBeInTheDocument();
    expect(screen.getByText('React / Angular / Vue')).toBeInTheDocument();
    expect(screen.getByText(/Missing Competencies/i)).toBeInTheDocument();
    expect(screen.getByText(/Personalized Recommendations/i)).toBeInTheDocument();
  });

  it('integrates with GitHub REST API, handles 404 error with retry, and renders profile and repos on success', async () => {
    const user = userEvent.setup();
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: false,
        status: 404,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          login: 'gaearon',
          name: 'Dan Abramov',
          avatar_url: 'https://example.com/avatar.png',
          public_repos: 250,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          {
            id: 101,
            name: 'overreacted.io',
            language: 'JavaScript',
            stargazers_count: 500,
            html_url: 'https://github.com/gaearon/overreacted.io',
          },
        ],
      });

    render(<ResumeAnalyzer career={softwareEngineer} />);

    const githubInput = screen.getByPlaceholderText(/e\.g\. torvalds, gaearon/i);
    await user.type(githubInput, 'gaearon');
    await user.click(screen.getByRole('button', { name: /Verify/i }));

    expect(
      await screen.findByText('GitHub user "gaearon" not found.')
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Retry/i }));

    await waitFor(() => {
      expect(screen.getByText('Dan Abramov')).toBeInTheDocument();
    });

    expect(screen.getByText(/@gaearon • 250 Public Repositories/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /overreacted\.io/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Paste your resume text here/i).value).toContain(
      'https://github.com/gaearon'
    );
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});
