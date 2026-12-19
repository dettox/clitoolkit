// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders clitoolkit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/clitoolkit/i);
    expect(titleElement).toBeInTheDocument();
});
