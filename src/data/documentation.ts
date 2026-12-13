export type DocumentationEntry = {
  id: string;
  title: string;
  category: string;
  status: "Published" | "In progress" | "Planned";
  description: string;
  tags: string[];
  href?: string;
};

export const documentation: DocumentationEntry[] = [
  {
    id: "01",
    title: "Cedius Developer Documentation",
    category: "REST API / Developer Documentation",
    status: "Published",
    description:
      "Follow a request through Cedius, from authentication to the webhook that reports what changed. The reference explains how resources fit together and what to do when a request fails.",
    tags: ["REST API", "Authentication", "Webhooks", "API Reference"],
    href: "https://daramolafemi.github.io/cedius-developer-docs/",
  },
  {
    id: "02",
    title: "ERC-20 Escrow Smart Contract Documentation",
    category: "Web3 / Smart Contract Documentation",
    status: "Published",
    description:
      "What happens to a client’s tokens between funding a job and paying a freelancer? Trace the contract through deposits, fees, withdrawals and refunds, with events and errors for the frontend.",
    tags: ["Solidity", "Ethereum", "ERC-20", "Escrow", "Smart Contracts"],
    href: "https://daramolafemi.github.io/erc20-escrow-smart-contract-docs/",
  },
  {
    id: "03",
    title: "Harmattan Developer & Product Guide",
    category: "Application Documentation",
    status: "Published",
    description:
      "How does a weather code become the sound of rain? Follow a forecast from Open-Meteo into Harmattan’s interface, then explore the audio controls, accessibility choices and troubleshooting guide.",
    tags: ["Weather API", "Open-Meteo", "Troubleshooting"],
    href: "https://daramolafemi.github.io/harmattan-developer-product-guide/",
  },
];
