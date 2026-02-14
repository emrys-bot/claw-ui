// Lift & Shift UI - Component Library
// A clean, maintainable, reusable React component library

// Buttons
export { Button, ButtonGroup, IconButton } from './Button';

// Form Inputs
export { Input, TextArea, Select } from './Input';

// Modal
export { Modal, ModalHeader, ModalBody, ModalFooter } from './Modal';

// Cards & Lists
export { Card, CardHeader, CardBody, CardFooter } from './Card';
export { SelectLine, SelectList } from './SelectLine';

// Navigation
export { Header } from './Header';

// Styles
export { default as styles } from '../styles.css';

// Design Tokens
export * from '../tokens/README.md';

/**
 * @example
 * import { Button, Modal, Input, SelectList } from 'lift-and-shift-ui';
 *
 * <Button variant="primary">Click Me</Button>
 * <Modal isOpen={show} onClose={() => setShow(false)}>Content</Modal>
 * <Input label="Email" value={email} onChange={setEmail} />
 */