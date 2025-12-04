import { render, screen } from '@testing-library/react';
import TestRender from './TestRender';

describe('TestRender Component', () => {
  it('should render the text "HelloJest"', () => {
    render(<TestRender />);

    const textElement = screen.getByText(/hellojest/i);

    expect(textElement).toBeInTheDocument();
  });
});
