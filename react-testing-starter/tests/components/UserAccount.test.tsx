import { render, screen } from '@testing-library/react'
import UserAccount from '../../src/components/UserAccount';
import { User } from '../../src/entities';

describe("Should render the User Profile",()=>{
    it('It should render the username', () => {
        const user: User = {
            id: 12,
            name: "aneesh",
            isAdmin: true
        }
        render(<UserAccount user={user}/>);

        expect(screen.getByText(user.name)).toBeInTheDocument;
    })

    it('It should render the edit button if user is admin', () => {
        const user = {
            id: 12,
            name: "aneesh",
            isAdmin: true
        }
        render(<UserAccount user={user}/>);
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument;
        expect(button).toHaveTextContent(/edit/i);
    })
    
    it('It should not render the edit button if user is not admin', () => {
        const user = {
            id: 12,
            name: "aneesh",
            isAdmin: false
        }
        render(<UserAccount user={user}/>);
        const button = screen.queryByRole('button');
        expect(button).not.toBeInTheDocument;
    })
});