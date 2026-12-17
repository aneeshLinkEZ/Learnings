import { render, screen } from '@testing-library/react'
import Greet from '../../src/components/Greet'

describe('Greet', () => {
    it('should render the correct greeting when name is provided', () => {
        render(<Greet name="Mosh" />);
        const heading = screen.getByRole('heading'); 
        expect(heading).toBeInTheDocument;
        expect(heading).toHaveTextContent(/mosh/i);
    })


    it('should render the Login button when the name is not provided', () => {
        render(<Greet />);
        const heading = screen.getByRole('button'); 
        expect(heading).toBeInTheDocument;
        expect(heading).toHaveTextContent(/login/i);
    })
})