import { writeFile } from "fs/promises";
import { join } from "path";

async function createPlaceholderSVG(text, filename) {
  const svg = `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#4F46E5"/>
    <text x="200" y="150" font-family="Arial" font-size="24" fill="white" text-anchor="middle">
      ${text}
    </text>
  </svg>`;

  await writeFile(filename, svg);
}

async function createPlaceholders() {
  const placeholders = [
    { text: "NBA Logo", filename: "nba-placeholder.svg" },
    { text: "Avatar", filename: "avatar-placeholder.svg" },
    { text: "Blog Image", filename: "blog-placeholder.svg" },
    { text: "NFL Team", filename: "nfl-placeholder.svg" },
    { text: "Default Image", filename: "default-placeholder.svg" },
  ];

  for (const { text, filename } of placeholders) {
    await createPlaceholderSVG(text, join("public/placeholders", filename));
  }
}

createPlaceholders().catch(console.error);
