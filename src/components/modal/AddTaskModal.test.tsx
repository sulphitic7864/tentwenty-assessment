import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import AddTaskModal from "./AddTaskModal";

describe("AddTaskModal", () => {
  it("shows validation errors when required fields are empty", async () => {
    const user = userEvent.setup();

    render(
      <AddTaskModal
        isOpen={true}
        onClose={() => undefined}
        dayDate="Jan 21"
        onAddTask={() => undefined}
      />
    );

    fireEvent.change(screen.getByRole("spinbutton"), { target: { value: "0" } });
    await user.click(screen.getByRole("button", { name: /add entry/i }));

    expect(screen.getByText(/project name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/type of work is required/i)).toBeInTheDocument();
    expect(screen.getByText(/task description is required/i)).toBeInTheDocument();
    expect(screen.getByText(/hours must be greater than 0/i)).toBeInTheDocument();
  });

  it("submits valid data", async () => {
    const user = userEvent.setup();
    const onAddTask = vi.fn();

    render(
      <AddTaskModal
        isOpen={true}
        onClose={() => undefined}
        dayDate="Jan 21"
        onAddTask={onAddTask}
      />
    );

    await user.type(screen.getByPlaceholderText(/enter project name/i), "Design System");
    await user.type(screen.getByPlaceholderText(/enter type of work/i), "Implementation");
    await user.type(screen.getByPlaceholderText(/write text here/i), "Wireframe updates");
    await user.click(screen.getByRole("button", { name: /add entry/i }));

    expect(onAddTask).toHaveBeenCalledWith({ project: "Design System", hours: 12 });
  });
});
