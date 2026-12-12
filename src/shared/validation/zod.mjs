import { z } from 'zod';

// Zod's compiled mode uses eval, which our Content Security Policy blocks
z.config({ jitless: true });

export { z };
