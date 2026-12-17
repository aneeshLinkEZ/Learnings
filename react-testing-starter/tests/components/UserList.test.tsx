import { render, screen } from '@testing-library/react'
import UserList from '../../src/components/UserList';
import { User } from '../../src/entities';

describe("User List",()=>{
    it('Is should render No user if the user array is Empty',()=>{
        render(<UserList users={[]}/>)
        // const user:User[] = [];
        expect(screen.getByText(/No users/i)).toBeInTheDocument;
    });

     it('Is should render No user if the user array is Empty',()=>{
        const user:User[] = [{id:1, name:"aneesh"},{id:2, name:"kishor"}];

        render(<UserList users={user}/>)

        user.forEach(user => {
            const link = screen.getByRole('link',{name: user.name});
            expect(link).toBeInTheDocument;
            expect(link).toHaveAttribute('href', `/users/${user.id}`);
        });
    });
});