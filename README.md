# Lift & Shift UI Component Library

A clean, maintainable, reusable React component library for workout tracking and fitness applications.

## Installation

```bash
npm install lift-and-shift-ui
```

## Quick Start

```jsx
import { Button, Input, Modal, SelectList } from 'lift-and-shift-ui';
import 'lift-and-shift-ui/styles.css';

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Button onClick={() => setShowModal(true)}>
        Open Modal
      </Button>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Create Program"
      >
        <Input
          label="Program Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Starting Strength"
        />
        <Button fullWidth>Save</Button>
      </Modal>
    </>
  );
}
```

## Design System

### Color Palette

```css
:root {
  /* Dark theme backgrounds */
  --bg-primary: #121212;      /* Main page background */
  --bg-secondary: #1e1e1e;    /* Cards, containers */
  --bg-elevated: #2d2d2d;     /* Hover states */

  /* Text */
  --text-primary: #ffffff;
  --text-secondary: #b3b3b3;

  /* Accent */
  --accent-color: #2d5a27;    /* Primary buttons */
  --accent-hover: #22441e;

  /* Semantic */
  --error-color: #cf6679;
  --success-color: #4caf50;
  --border-color: #333333;
}
```

### Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-size-base` | 1rem | Body text |
| `--font-size-lg` | 1.125rem | Body large |
| `--font-size-xl` | 1.25rem | Headings h4 |
| `--font-size-2xl` | 1.5rem | Headings h3 |
| `--font-size-3xl` | 1.75rem | Headings h2 |
| `--font-size-4xl` | 2rem | Headings h1 |

### Spacing

```css
--spacing-xs: 4px;   /* 0.25rem */
--spacing-sm: 8px;   /* 0.5rem */
--spacing-md: 16px;  /* 1rem */
--spacing-lg: 20px;  /* 1.25rem */
--spacing-xl: 24px;  /* 1.5rem */
--spacing-2xl: 32px; /* 2rem */
```

## Components

### Button

```jsx
import { Button, ButtonGroup, IconButton } from 'lift-and-shift-ui';

// Primary button
<Button>Save Program</Button>

// With icon
<Button icon={<PlusIcon />}>Add Exercise</Button>

// Variants
<Button variant="secondary">Cancel</Button>
<Button variant="danger">Delete</Button>
<Button variant="ghost">Learn More</Button>

// Sizes
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>

// Loading state
<Button loading>Saving...</Button>

// Full width
<Button fullWidth>Submit</Button>

// Button group
<ButtonGroup>
  <Button variant="secondary">Cancel</Button>
  <Button>Save</Button>
</ButtonGroup>

// Icon button
<IconButton
  icon={<DeleteIcon />}
  variant="danger"
  ariaLabel="Delete item"
  onClick={handleDelete}
/>
```

### Form Inputs

```jsx
import { Input, TextArea, Select } from 'lift-and-shift-ui';

// Text input
<Input
  label="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="Enter your email"
  required
/>

// With error
<Input
  label="Password"
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  error={errors.password}
/>

// With hint
<Input
  label="Username"
  value={username}
  onChange={setUsername}
  hint="Must be 3-20 characters"
/>

// TextArea
<TextArea
  label="Description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  placeholder="Enter a description..."
  rows={4}
  maxLength={500}
/>

// Select dropdown
<Select
  label="Category"
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  options={[
    { value: 'strength', label: 'Strength' },
    { value: 'cardio', label: 'Cardio' },
    { value: 'flexibility', label: 'Flexibility' },
  ]}
  placeholder="Select a category..."
/>
```

### Modal

```jsx
import { Modal } from 'lift-and-shift-ui';

<Modal
  isOpen={isOpen}
  onClose={handleClose}
  title="Create Program"
  size="medium"
>
  <form onSubmit={handleSubmit}>
    <Input label="Name" value={name} onChange={setName} />
    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
      <Button variant="secondary" onClick={handleClose}>Cancel</Button>
      <Button type="submit">Create</Button>
    </div>
  </form>
</Modal>

// Small modal for confirmations
<Modal
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  title="Delete Confirmation"
  size="small"
>
  <p>Are you sure you want to delete this program?</p>
  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
    <Button variant="secondary" onClick={() => setShowConfirm(false)}>Cancel</Button>
    <Button variant="danger" onClick={handleDelete}>Delete</Button>
  </div>
</Modal>
```

### Cards & Lists

```jsx
import { Card, CardHeader, CardBody, CardFooter, SelectList, SelectLine } from 'lift-and-shift-ui';

// Basic card
<Card>
  <CardHeader title="Program Details" subtitle="12 week strength program" />
  <CardBody>
    <p>Description of the workout program...</p>
  </CardBody>
  <CardFooter>
    <Button>Start Workout</Button>
  </CardFooter>
</Card>

// Select list with items
<SelectList
  title="Programs"
  subtitle="Select a program"
  addButton={
    <Button icon={<PlusIcon />} fullWidth>Add Program</Button>
  }
  emptyState={{
    message: "No programs yet",
    description: "Create your first workout program",
    action: { label: 'Create Program', onClick: handleCreate }
  }}
>
  {programs.map(program => (
    <SelectLine
      key={program.id}
      id={program.id}
      name={program.name}
      description={program.description}
      clickHandler={handleSelect}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  ))}
</SelectList>

// Clickable card
<Card
  variant="elevated"
  hoverable
  clickable
  onClick={() => handleSelect(item)}
>
  <CardBody>
    <h3>{item.name}</h3>
    <p>{item.description}</p>
  </CardBody>
</Card>
```

### Header

```jsx
import { Header } from 'lift-and-shift-ui';

<Header
  title="Lift and Shift"
  user={currentUser}
  onLogout={handleLogout}
/>

// With custom actions
<Header
  showBack
  title="Programs"
  onBack={() => navigate(-1)}
  actions={
    <Button variant="ghost" size="small">Settings</Button>
  }
/>
```

## Accessibility

All components follow WAI-ARIA guidelines:

- Proper `aria-label` and `aria-describedby` attributes
- Focus management for modals
- Keyboard navigation support
- Screen reader compatible

## Responsive Design

Components automatically adapt to:

- Desktop (768px+)
- Tablet (480-768px)
- Mobile (<480px)

Touch targets meet 44px minimum on mobile devices.

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

## Tech Stack

- React 18+
- Vite
- CSS Custom Properties
- PropTypes for type checking

## License

MIT