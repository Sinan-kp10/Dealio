import { KNOWLEDGE_DOCUMENTS } from "./knowledge-documents";

const TARGET_CHUNK_SIZE = 2000;
const MAX_CHUNK_SIZE = 2500;
const OVERLAP_SIZE = 250;

interface KnowledgeSection {
  title: string;
  content: string;
}

interface KnowledgeDocument {
    key: string;
    content: string;
    allowedRoles: KnowledgeChunk["allowedRoles"];
}

interface KnowledgeChunk {
  documentKey: string;
  sectionTitle: string;
  chunkIndex: number;
  content: string;
  allowedRoles: (typeof KNOWLEDGE_DOCUMENTS)[number]["allowedRoles"];
}

// Split Markdown into heading-based sections.
const splitIntoSections = (content: string): KnowledgeSection[] => {
  const sections: KnowledgeSection[] = [];
  const headingRegex = /^#{1,6}\s+(.+)$/gm;

  let lastIndex = 0;
  let currentTitle = "General";
  let match: RegExpExecArray | null;

    while ((match = headingRegex.exec(content)) !== null) {
        const sectionContent = content.slice(lastIndex, match.index).trim();

        if (sectionContent) {
            sections.push({
                title: currentTitle,
                content: sectionContent,
            });
        }

        currentTitle = match[1].trim();
        lastIndex = headingRegex.lastIndex;
    }

    const remainingContent = content.slice(lastIndex).trim();

    if (remainingContent) {
        sections.push({
            title: currentTitle,
            content: remainingContent,
        });
    }

    return sections;
};

// Split oversized paragraphs into smaller sentence-based blocks.
const splitLongParagraph = (paragraph: string): string[] => {
    if (paragraph.length <= MAX_CHUNK_SIZE) {
        return [paragraph];
    }

    const sentences = paragraph.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [paragraph];

    const blocks: string[] = [];
    let current = "";

    for (const sentence of sentences) {
        const trimmed = sentence.trim();

        if (!trimmed) continue;

        if (trimmed.length > MAX_CHUNK_SIZE) {
            if (current) {
                blocks.push(current);
                current = "";
            }

            const words = trimmed.split(/\s+/);
            let wordBlock = "";

            for (const word of words) {
                const candidate = wordBlock ? `${wordBlock} ${word}`: word;

                if (candidate.length > MAX_CHUNK_SIZE && wordBlock) {
                    blocks.push(wordBlock);
                    wordBlock = word;
                } else {
                    wordBlock = candidate;
                }
            }

            if (wordBlock) blocks.push(wordBlock);

            continue;
        }

        const candidate = current ? `${current} ${trimmed}` : trimmed;

        if (candidate.length > MAX_CHUNK_SIZE && current) {
        blocks.push(current);
        current = trimmed;
        } else {
        current = candidate;
        }
    }

    if (current) blocks.push(current);

    return blocks;
};

// Group paragraphs while respecting the target and maximum sizes.
const splitSectionIntoChunks = (content: string): string[] => {
    const paragraphs = content
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);

    const blocks = paragraphs.flatMap(splitLongParagraph);

    const chunks: string[] = [];
    let current = "";

    for (const block of blocks) {
        const candidate = current ? `${current}\n\n${block}` : block;

        if (candidate.length > TARGET_CHUNK_SIZE && current) {
            chunks.push(current);
            current = block;
        } else {
            current = candidate;
        }
    }

    if (current) chunks.push(current);

    return chunks;
};

const addOverlap = (chunks: string[]): string[] => {
    if (chunks.length <= 1) return chunks;

    return chunks.map((chunk, index) => {
        if (index === 0) return chunk;

        const previousChunk = chunks[index - 1];
        const overlap = previousChunk.slice(-OVERLAP_SIZE);

        return `${overlap}\n\n${chunk}`;
    });
};

export const chunkKnowledgeDocument = (document : KnowledgeDocument): KnowledgeChunk[] => {
    const sections = splitIntoSections(document.content);

    let chunkIndex = 0;

    return sections.flatMap((section) => {
        const sectionChunks = splitSectionIntoChunks(section.content);
        const chunksWithOverlap = addOverlap(sectionChunks);

        return chunksWithOverlap.map((content) => ({
            documentKey: document.key,
            sectionTitle: section.title,
            chunkIndex: chunkIndex++,
            content,
            allowedRoles: document.allowedRoles,
        }));
    });
};
