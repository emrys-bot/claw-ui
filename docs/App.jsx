import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Button, IconButton } from '../src/components/Button';
import { Input, TextArea, Select } from '../src/components/Input';
import { Modal } from '../src/components/Modal';
import { Card, CardHeader, CardBody, CardFooter } from '../src/components/Card';
import { SelectList, SelectLine } from '../src/components/SelectLine';
import { Header } from '../src/components/Header';
import './Docs.css';

// Sample data
const samplePrograms = [
  { id: 1, name: 'Starting Strength', description: 'Beginner linear progression' },
  { id: 2, name: '531 BBB', description: '5/3/1 Building the Base' },
  { id: 3, name: 'Upper/Lower Split', description: '4 day upper/lower routine' },
];

const sampleOptions = [
  { value: 'strength', label: 'Strength' },
  { value: 'hypertrophy', label: 'Hypertrophy' },
  { value: 'conditioning', label: 'Conditioning' },
];

// Page components
const HomePage = () => (
  <div className="docs-home">
    <h1>Lift & Shift UI</h1>
    <p className="docs-subtitle">A React component library for fitness applications</p>

    <div className="docs-quick-start">
      <h2>Quick Start</h2>
      <pre><code>{`import { Button, Input, Modal } from 'lift-and-shift-ui';

<Button variant="primary">Save</Button>
<Input label="Email" />
<Modal isOpen={show} onClose={() => setShow(false)} />`}</code></pre>
    </div>

    <h2>Components</h2>
    <div className="docs-component-grid">
      {['Button', 'Input', 'Select', 'Modal', 'Card', 'SelectList', 'Header'].map(name => (
        <Link key={name} to={`/components/${name.toLowerCase()}`} className="docs-card-link">
          <Card hoverable clickable>
            <CardBody>
              <h3>{name}</h3>
              <p>View {name} documentation and examples</p>
            </CardBody>
          </Card>
        </Link>
      ))}
    </div>
  </div>
);

const ButtonPage = () => {
  const [loading, setLoading] = useState(false);

  const handleLoadingClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="docs-page">
      <h1>Button</h1>
      <p>Versatile button component with multiple variants and sizes.</p>

      <section>
        <h2>Variants</h2>
        <div className="docs-demo-row">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </section>

      <section>
        <h2>Sizes</h2>
        <div className="docs-demo-row">
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </div>
      </section>

      <section>
        <h2>States</h2>
        <div className="docs-demo-row">
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
          <Button loading onClick={handleLoadingClick}>
            {loading ? 'Loading...' : 'Click to Load'}
          </Button>
          <Button fullWidth>Full Width</Button>
        </div>
      </section>

      <section>
        <h2>With Icons</h2>
        <div className="docs-demo-row">
          <Button icon={<PlusIcon />}>Add Item</Button>
          <Button icon={<PlusIcon />} iconPosition="right">Add Item</Button>
        </div>
      </section>

      <section>
        <h2>Code Example</h2>
        <pre><code>{`<Button
  variant="primary"
  size="medium"
  loading={false}
  onClick={handleClick}
>
  Save Program
</Button>`}</code></pre>
      </section>
    </div>
  );
};

const InputPage = () => {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  return (
    <div className="docs-page">
      <h1>Input</h1>
      <p>Flexible text input with validation and icons.</p>

      <section>
        <h2>Basic Input</h2>
        <div className="docs-demo">
          <Input
            label="Email Address"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter your email"
          />
        </div>
      </section>

      <section>
        <h2>With Error</h2>
        <div className="docs-demo">
          <Input
            label="Password"
            type="password"
            value="wrongpassword"
            onChange={() => {}}
            error="Password must be at least 8 characters"
          />
        </div>
      </section>

      <section>
        <h2>With Hint</h2>
        <div className="docs-demo">
          <Input
            label="Username"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            hint="3-20 characters, letters only"
          />
        </div>
      </section>

      <section>
        <h2>With Icons</h2>
        <div className="docs-demo">
          <Input
            label="Search"
            placeholder="Search exercises..."
            leftIcon={<SearchIcon />}
          />
        </div>
      </section>
    </div>
  );
};

const SelectPage = () => {
  const [value, setValue] = useState('');

  return (
    <div className="docs-page">
      <h1>Select</h1>
      <p>Custom styled dropdown select component.</p>

      <section>
        <h2>Basic Select</h2>
        <div className="docs-demo">
          <Select
            label="Training Focus"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            options={sampleOptions}
            placeholder="Select a focus area"
          />
        </div>
      </section>

      <section>
        <h2>With Error</h2>
        <div className="docs-demo">
          <Select
            label="Category"
            value=""
            onChange={() => {}}
            options={sampleOptions}
            error="Please select a category"
          />
        </div>
      </section>
    </div>
  );
};

const ModalPage = () => {
  const [showBasic, setShowBasic] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="docs-page">
      <h1>Modal</h1>
      <p>Dialog overlay for focused user interactions.</p>

      <section>
        <h2>Basic Modal</h2>
        <div className="docs-demo">
          <Button onClick={() => setShowBasic(true)}>Open Modal</Button>

          <Modal
            isOpen={showBasic}
            onClose={() => setShowBasic(false)}
            title="Create Program"
          >
            <Input label="Program Name" placeholder="e.g., Starting Strength" />
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setShowBasic(false)}>Cancel</Button>
              <Button onClick={() => setShowBasic(false)}>Create</Button>
            </div>
          </Modal>
        </div>
      </section>

      <section>
        <h2>Confirmation Modal</h2>
        <div className="docs-demo">
          <Button variant="danger" onClick={() => setShowConfirm(true)}>
            Delete Program
          </Button>

          <Modal
            isOpen={showConfirm}
            onClose={() => setShowConfirm(false)}
            title="Delete Confirmation"
            size="small"
          >
            <p>Are you sure you want to delete this program? This action cannot be undone.</p>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setShowConfirm(false)}>Cancel</Button>
              <Button variant="danger" onClick={() => setShowConfirm(false)}>Delete</Button>
            </div>
          </Modal>
        </div>
      </section>
    </div>
  );
};

const CardPage = () => (
  <div className="docs-page">
    <h1>Card</h1>
    <p>Container component for grouping related content.</p>

    <section>
      <h2>Basic Card</h2>
      <div className="docs-demo">
        <Card>
          <CardHeader title="Program Details" subtitle="12 week strength program" />
          <CardBody>
            <p>This is a sample workout program card. Cards can contain any content.</p>
          </CardBody>
          <CardFooter>
            <Button>Start Workout</Button>
          </CardFooter>
        </Card>
      </div>
    </section>

    <section>
      <h2>Elevated Card</h2>
      <div className="docs-demo">
        <Card variant="elevated">
          <CardHeader title="Elevated Card" />
          <CardBody>
            <p>Cards with elevated variant have a shadow effect.</p>
          </CardBody>
        </Card>
      </div>
    </section>

    <section>
      <h2>Clickable Card</h2>
      <div className="docs-demo">
        <Card variant="elevated" hoverable clickable onClick={() => alert('Card clicked!')}>
          <CardBody>
            <h3>Click Me</h3>
            <p>This card is interactive with hover effects.</p>
          </CardBody>
        </Card>
      </div>
    </section>
  </div>
);

const SelectListPage = () => {
  const handleSelect = (id) => alert(`Selected: ${id}`);
  const handleEdit = (id, name) => alert(`Edit: ${name} (${id})`);
  const handleDelete = (id, name) => alert(`Delete: ${name} (${id})`);

  return (
    <div className="docs-page">
      <h1>SelectList & SelectLine</h1>
      <p>List components for displaying selectable items.</p>

      <section>
        <h2>SelectList with Items</h2>
        <div className="docs-demo">
          <SelectList
            title="Programs"
            subtitle="Select a program to edit"
            addButton={<Button icon={<PlusIcon />} fullWidth>Add Program</Button>}
          >
            {samplePrograms.map(program => (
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
        </div>
      </section>

      <section>
        <h2>Empty State</h2>
        <div className="docs-demo">
          <SelectList
            title="Exercises"
            emptyState={{
              message: "No exercises yet",
              description: "Add your first exercise to get started",
              action: { label: 'Add Exercise', onClick: () => alert('Add clicked') }
            }}
          />
        </div>
      </section>
    </div>
  );
};

const HeaderPage = () => (
  <div className="docs-page">
    <h1>Header</h1>
    <p>Navigation header with title and actions.</p>

    <section>
      <h2>Basic Header</h2>
      <div className="docs-demo docs-demo--full">
        <Header
          title="Lift and Shift"
          user={{ name: 'John' }}
          onLogout={() => alert('Logout')}
        />
      </div>
    </section>

    <section>
      <h2>With Back Button</h2>
      <div className="docs-demo docs-demo--full">
        <Header
          showBack
          title="Programs"
          subtitle="Manage your programs"
          onBack={() => alert('Back clicked')}
          actions={<Button variant="ghost" size="small">Settings</Button>}
        />
      </div>
    </section>
  </div>
);

// Simple icons
const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// Main App
function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="docs-app">
      {!isHome && (
        <nav className="docs-nav">
          <Link to="/" className="docs-nav-brand">Lift & Shift UI</Link>
          <div className="docs-nav-links">
            <Link to="/components/button">Button</Link>
            <Link to="/components/input">Input</Link>
            <Link to="/components/select">Select</Link>
            <Link to="/components/modal">Modal</Link>
            <Link to="/components/card">Card</Link>
            <Link to="/components/selectlist">SelectList</Link>
            <Link to="/components/header">Header</Link>
          </div>
        </nav>
      )}

      <main className="docs-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/components/button" element={<ButtonPage />} />
          <Route path="/components/input" element={<InputPage />} />
          <Route path="/components/select" element={<SelectPage />} />
          <Route path="/components/modal" element={<ModalPage />} />
          <Route path="/components/card" element={<CardPage />} />
          <Route path="/components/selectlist" element={<SelectListPage />} />
          <Route path="/components/header" element={<HeaderPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;