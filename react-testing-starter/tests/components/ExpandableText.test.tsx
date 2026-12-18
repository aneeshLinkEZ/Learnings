import { render, screen } from "@testing-library/react";
import ExpandableText from "../../src/components/ExpandableText";
import userEvent from "@testing-library/user-event";

describe("should render", () => {
    const limit = 255;
    const longText = 'a'.repeat(limit+1);
    const shortText = "short text by aneesh";
    const truncatedText = longText.substring(0,limit) + '...';


  it("should show full text is char less than 255", () => {
    render(<ExpandableText text={shortText} />);

    expect(screen.getByText(shortText)).toBeInTheDocument();
  });

  it("should show short text is char greater than 255", async () => {
    render(<ExpandableText text={longText} />);

    expect(screen.getByText(truncatedText)).toBeInTheDocument();
    const showMoreBtn = screen.getByText(/more/i);
    expect(showMoreBtn).toBeInTheDocument();
  });

  it("should expand test when show more btn is clicked", async () => {
    render(<ExpandableText text={longText} />);

    expect(screen.getByText(truncatedText)).toBeInTheDocument();
    const showMoreBtn = screen.getByRole("button", { name: "Show More" });
    await userEvent.click(showMoreBtn);
    
    expect(screen.getByText(longText)).toBeInTheDocument();
    expect(screen.getByText(/less/i)).toBeInTheDocument();
  });

  it("should collapse test when show less btn is clicked", async () => {
    render(<ExpandableText text={longText} />);
    expect(screen.getByText(truncatedText)).toBeInTheDocument();
    const showMoreBtn = screen.getByRole("button", { name: "Show More" });
    await userEvent.click(showMoreBtn);
    await userEvent.click(showMoreBtn);
    
    expect(screen.getByText(truncatedText)).toBeInTheDocument();
    expect(screen.getByText(/more/i)).toBeInTheDocument();
  });
  
});
