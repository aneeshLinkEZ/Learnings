import { render, screen } from "@testing-library/react";
import TermsAndConditions from "../../src/components/TermsAndConditions";
import userEvent from "@testing-library/user-event";

describe("TermsAndconditions", () => {
  const renderComponent = () => {
    render(<TermsAndConditions />);

    return{
        heading: screen.getByRole("heading"),
        checkBox: screen.getByRole("checkbox"),
        button: screen.getByRole("button", { name: /submit/i })
    }
  };

  it("Should render the initial state", () => {
    const {heading, checkBox, button} = renderComponent();

    expect(heading).toHaveTextContent("Terms & Conditions");

    expect(checkBox).not.toBeChecked();

    expect(button).toBeDisabled();
  });

  it("Should enable the button when checkBox is checked", async () => {
    const { checkBox, button} = renderComponent();

    await userEvent.click(checkBox);

    expect(button).toBeEnabled();
  });
});
