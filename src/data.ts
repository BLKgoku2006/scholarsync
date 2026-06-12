import { Note } from './types';

export const DEFAULT_NOTES: Note[] = [
  {
    id: 'quantum-computing-foundations',
    title: 'Quantum Computing: Theoretical Foundations and Scalability Challenges',
    subject: 'Physics',
    university: 'Stanford University',
    description: 'Comprehensive analysis focusing specifically on the transition from Noisy Intermediate-Scale Quantum (NISQ) devices to fault-tolerant systems. Analyzes qubit coherence and quantum algorithms.',
    authorName: 'Dr. Elena Volkov',
    authorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgTi6CAIs3FZd-N4t-gdsJ1t1B5_hFPFmNwKXWzpIALLmWoP4QTj-J6ftVcIs9bifMNOD7RHVjpN446msmbwshvj6BdzZs4Jl-L9lnOg_1lOp5RS-DvehIk3wNiwBieojHWDoWWuiTV4lBUdfZnj7NOAH8qY42oLjAqMDPxiYbVoSII1OdogKeehrnGFw1-ymfugg8ArwhEvBxmq3uqYrFXic8txNa-YmyIqBKGjNqofmNppkWA-kYM23GYOu7RsVEjqH3hgq2iA0',
    rating: 4.9,
    ratingCount: 1200,
    downloads: '8.4k',
    totalPages: 42,
    abstract: 'This paper explores the burgeoning field of quantum computation, focusing specifically on the transition from Noisy Intermediate-Scale Quantum (NISQ) devices to fault-tolerant systems. We analyze the mathematical underpinnings of qubit coherence and the algorithmic advantages offered by Shor\'s and Grover\'s variants. Furthermore, we discuss the practical limitations of cryogenic environments and the promising potential of topological insulators in maintaining state stability.',
    sections: [
      {
        title: '1. Introduction',
        content: [
          'The dawn of quantum superiority has shifted the paradigm of computational physics. As traditional Moore\'s Law silicon scaling reaches its atomic limits, the exploitation of superposition and entanglement presents a new frontier for resolving NP-hard problems.',
          'However, the path to commercial viability is fraught with decoherence hurdles and the exponential complexity of error correction protocols.'
        ]
      },
      {
        title: '2. Mathematical Formulation',
        content: [
          'In formulating a quantum processor state, we describe the composite wave function as a pure state inside a complex Hilbert space. The temporal evolution follows the Schrodinger equation, where the Hamiltonian is controlled via exterior microwave or laser pulses.',
          'Decoherence, modeled through the Lindblad master equation, represents the coupling of the system to the surrounding thermal bath, inducing phase-flip and bit-flip errors at rates critical to NISQ thresholds.'
        ]
      }
    ],
    figureImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHKOxfS88WCl_g3o-dk5xNk8PfkCxd3XI8h8-2SyNjeeffZWoBm1aUd4ycRuWHlTBK3hdnYTV_vs8bx9cAPDqxoUJcRZg2zB25G5WmaiaP521RNXxmOdSuHf4qr_nX8SU1VA7d1aQ28PGvPHgDOjQ39vf0CQvjso8IAcYd3YcZ6Ixdx88eIlDhXI7g953n7smMURBOQnNVHE9s0XnE6v2KcSaQhJUFuN3gB2yDdk9Lc9plyEJ3ruLTWPS3uQ5FR0b2AFF9IiQ6-4I',
    figureCaption: 'Figure 1: Probability density mapping of a trapped-ion qubit array.'
  },
  {
    id: 'quantum-mechanics-fundamentals',
    title: 'Quantum Mechanics Fundamentals',
    subject: 'Physics',
    university: 'MIT',
    description: 'Comprehensive study guide covering wave-particle duality, Schrödinger equations, and uncertainty principles.',
    authorName: 'Dr. Elena Volkov',
    authorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgTi6CAIs3FZd-N4t-gdsJ1t1B5_hFPFmNwKXWzpIALLmWoP4QTj-J6ftVcIs9bifMNOD7RHVjpN446msmbwshvj6BdzZs4Jl-L9lnOg_1lOp5RS-DvehIk3wNiwBieojHWDoWWuiTV4lBUdfZnj7NOAH8qY42oLjAqMDPxiYbVoSII1OdogKeehrnGFw1-ymfugg8ArwhEvBxmq3uqYrFXic8txNa-YmyIqBKGjNqofmNppkWA-kYM23GYOu7RsVEjqH3hgq2iA0',
    rating: 4.9,
    ratingCount: 1200,
    downloads: '8.4k',
    totalPages: 16,
    abstract: 'This basic guide introduces the core physical axioms of modern quantum mechanics. We investigate the dual nature of light and matter, the statistical interpretation of the Born rule, and solved solutions to the infinite square well and harmonic oscillator systems.',
    sections: [
      {
        title: 'Introduction to Wavefunctions',
        content: [
          'The state of a quantum particle of mass m moving in a one-dimensional potential V(x) is completely described by its wave function Psi(x, t).',
          'We evaluate probability distributions, expectation values of position and momentum, and formulate the physical motivation behind the Heisenberg relation.'
        ]
      }
    ]
  },
  {
    id: 'microeconomics-analysis-101',
    title: 'Microeconomics Analysis 101',
    subject: 'Business',
    university: 'Oxford',
    description: 'Key concepts on supply-demand curves, market equilibrium, and consumer behavior analysis with real-world examples.',
    authorName: 'Mark J. Thompson',
    authorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDc8RqoLBXLpFXzeoVPUmszVjyiORaSYiXD0vraOcxi9iu6td8wdBo1HyViV91s03W9u7W1Mf_0PjuRZTxKt-vulkxHdklyg-Vd1G_CDAN6zqVQp-Bx1qcC9qez7rsqSH69NxIgKGkYk3jeFXCf0kaSSE1N6pEPUeKch9oQVvPUub4Ao0XSchYp7FahDDVZgOmU-MfPpBUtxYzcdcIP6w59PCFM5aPoGadcGgAikQCmEDD1q7zT_nRnOX9ALXsRQGOs-8eHJI-03v4',
    rating: 4.7,
    ratingCount: 850,
    downloads: '3.2k',
    bgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIjIgZ5zou-8ilpwsNCRuX1vHrwbBJp4-ODGPzqQXbZfl1oJt_QBmrV7SEgyHMiph_dOmgJddF8cn25Fg5ZttIP0dmOHtgN3PnE8oAnyHVFf_aS5mAkVGwNTWwtOzqWPTGG2ig-LO-mcTn_JuEgf-N4u4LCYuxs_dpXTHpG2KrfxyhMp2rP_rkNmjEqDRH5lKYUCvRsTupkjb6-xqlkKDyXgCwu6dnRz3S0erbLNJ4uGm-C0m-4a4bRmtLD5pL5nzzWzPatlUNa-Y',
    totalPages: 24,
    abstract: 'This review develops microeconomic logic based on optimization principles. We research consumer demand theories, indifference mappings, marginal utilities, and general equilibrium models under competitive and monopolistic market definitions.',
    sections: [
      {
        title: '1. Utility Maximization',
        content: [
          'Consumers choose a bundle of goods to maximize satisfaction subject to budget constraints.',
          'Through Lagrange multipliers, we derive the standard condition that the Marginal Rate of Substitution matches the relative price ratio.'
        ]
      }
    ]
  },
  {
    id: 'algorithms-data-structures',
    title: 'Algorithms & Data Structures',
    subject: 'Computer Science',
    university: 'Stanford University',
    description: 'Detailed notes on Big O notation, sorting algorithms, and complex tree structures for computer science majors.',
    authorName: 'Linda Shao',
    rating: 5.0,
    ratingCount: 2400,
    downloads: '15k',
    totalPages: 38,
    abstract: 'A deep-dive syllabus reviewing the complexity bounds, correctness parameters, and dynamic memory implementations of structural data organizations, including Red-Black Trees, Binary Heaps, and graph models.',
    sections: [
      {
        title: 'Asymptotic Analysis',
        content: [
          'Understanding algorithmic runtime demands a formal language: Big O, Big Omega, and Big Theta.',
          'We evaluate nested loops, recursive tree structures, and formulate mathematical proofs for recurrence equations using the Master Theorem.'
        ]
      }
    ]
  },
  {
    id: 'international-law-treaties',
    title: 'International Law Treaties',
    subject: 'Law',
    university: 'Yale',
    description: 'Summarized analysis of major international law frameworks, sovereignty, and human rights treaties.',
    authorName: 'Prof. Sarah Jenkins',
    authorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPleQJIjgs2NldQgfmTCxIHuMCqihRz50PK6RCb4HBTQVU544CutbrXudEY11feZmyWWm_6XjPFQHqnJ2f7p1D1f8sZHOb7Y2Roac9xVFK8k1vR4lFQtIk8dUs22eEYXCtxFsMX5_ncmrBEDrzgUoY5WHlBDNhhvuMC9Un9s6satHeNg99CKx2j0kxPrI06QHfw69XWG80tt8g9WFUPpSE7uBVN49Zx31cR4dPrEzRySuWsv55-SFxgLIKLbQ-bo_kIzgz1Lsyo8o',
    rating: 4.8,
    ratingCount: 432,
    downloads: '1.1k',
    bgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDxoTJc7llAV66z0n42vHClBY6zCfYHEDZMKGIVTYWUXzHEtn2nwjaOjA3rAWCTgiQMw1G9hxcv4p4PO15AaJ-HL50cEg-HhDABYloyB4Fyu31ALooSph5IKxFKkw0TsgkWXfRqn9IEsBMSASAwflETYY0PH7Yb3a8B4M6IrFDIBypgBB2LHM92l3D8pAskyEong7CmNLA9-PJHJsYTuPjirut0MqNcVam3YyWb4EqYNpZTqJNHTlhTnAvAMjJRdETr4DXzEJQbbc',
    totalPages: 30,
    abstract: 'This legal analysis unpacks the statutory structures that guide diplomacy and inter-state treaties. We outline the Vienna Convention on the Law of Treaties, maritime jurisdictions, and judicial actions from the International Court of Justice.',
    sections: [
      {
        title: 'Sovereign Authority',
        content: [
          'State sovereignty underpins the consensus basis of classical international law.',
          'We evaluate exceptions to immunity, treaties ratification procedures, and the binding nature of customary international practice.'
        ]
      }
    ]
  }
];

export function getStoredNotes(): Note[] {
  const stored = localStorage.getItem('scholarsync_notes');
  if (!stored) {
    localStorage.setItem('scholarsync_notes', JSON.stringify(DEFAULT_NOTES));
    return DEFAULT_NOTES;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return DEFAULT_NOTES;
  }
}

export function saveNote(note: Partial<Note>): Note {
  const current = getStoredNotes();
  const newNote: Note = {
    id: note.id || `custom-${Date.now()}`,
    title: note.title || 'Untitled Lecture Note',
    subject: note.subject || 'Academic',
    university: note.university || 'Global Academy',
    description: note.description || 'No description provided.',
    authorName: note.authorName || 'Anonymous Student',
    authorImage: note.authorImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBno6aGaeIhL_vVXzH5-uSv99WKeiWMYzauFTAlqR52sQO6TtyAxdWUWy9en_z9_deOn82zt4TDGtWmzEFHWjdQwP29Xiaper5eWcLsd-VVntY42pi5s8_yGvwlvOTBvU0XGPwXLh-fGLlz8HcXsrFuNpkVJ95vZqAc9gUAAu_Oy6fA8l26p-tHgHaDPmGo60DcIkG1C0orgEJSyxyT0DvL_WcWds-kDHD6rSlKradRMxN92yMfonNBy9K-Arw8mvXSlzpQz2N6B4g',
    rating: 5.0,
    ratingCount: 1,
    downloads: '1',
    totalPages: 10,
    isCustom: true,
    abstract: note.description || 'No abstract text available.',
    sections: [
      {
        title: 'Uploaded Note Contents',
        content: [
          note.description || 'This document was contributed by the author on ScholarSync.'
        ]
      }
    ]
  };
  
  // Prepend to notes so it shows first in library!
  const updated = [newNote, ...current];
  localStorage.setItem('scholarsync_notes', JSON.stringify(updated));
  return newNote;
}
