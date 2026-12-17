import { render, screen } from '@testing-library/react'
import ProductImageGallery from '../../src/components/ProductImageGallery';

describe('ProductImageGallery', ()=>{
    it('should render nothing if the array is empty', () => {
        const {container} = render(<ProductImageGallery imageUrls={[]}/>);
        expect(container).toBeEmptyDOMElement();
    });

     it('should render nothing if the array is empty', () => {
        const imagesUrls:string[] = [
            "https://imgs.search.brave.com/8vMSoUBGdV8o93fxy-7mrsHe5mIDGbZDNe0LDWfGPwg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE0LzkxLzMzLzE4/LzM2MF9GXzE0OTEz/MzE4ODBfcExvMVZr/S21MbE1OTWFRRWts/UFh1U3ZUUVBBVlRy/R1YuanBn",
            "https://imgs.search.brave.com/Pf0uwcbZ3EeTBYgPsyBkzqoJHDDQZpZJXs7Y4DfxXIo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAyLzcwLzM1LzU1/LzM2MF9GXzI3MDM1/NTU2MF84RzBUaXc3/ZGx4algyMDRXZVI1/UzlmaUNlTXUyRVZw/Qy5qcGc"
        ]
        render(<ProductImageGallery imageUrls={imagesUrls}/>);
        const images = screen.getAllByRole('img');
        expect(images).toHaveLength(2);

        imagesUrls.forEach((url, index)=>{
            expect(images[index]).toHaveAttribute('src',url);
        });
    })
});