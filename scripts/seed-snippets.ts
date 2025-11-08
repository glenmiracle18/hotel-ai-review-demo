import { config } from "dotenv";
config({ path: ".env" });

async function loadDependencies() {
  const { pinecone, PINECONE_INDEX_NAME, VECTOR_DIMENSION } = await import(
    "../lib/pinecone"
  );
  const { createEmbedding } = await import("../lib/openai");
  const { hotelSnippets } = await import("../lib/snippets");

  return {
    pinecone,
    PINECONE_INDEX_NAME,
    VECTOR_DIMENSION,
    createEmbedding,
    hotelSnippets,
  };
}

async function createIndexIfNotExists(
  pinecone: any,
  PINECONE_INDEX_NAME: string,
  VECTOR_DIMENSION: number,
) {
  try {
    const indexList = await pinecone.listIndexes();
    const indexExists = indexList.indexes?.some(
      (index) => index.name === PINECONE_INDEX_NAME,
    );

    if (!indexExists) {
      await pinecone.createIndex({
        name: PINECONE_INDEX_NAME,
        dimension: VECTOR_DIMENSION,
        metric: "cosine",
        spec: {
          serverless: {
            cloud: "aws",
            region: "us-east-1",
          },
        },
      });
      await new Promise((resolve) => setTimeout(resolve, 60000));
    }
  } catch (error) {
    throw error;
  }
}

async function seedSnippets() {
  try {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY not found in environment variables");
    }
    if (!process.env.PINECONE_API_KEY) {
      throw new Error("PINECONE_API_KEY not found in environment variables");
    }
    if (!process.env.PINECONE_INDEX_NAME) {
      throw new Error("PINECONE_INDEX_NAME not found in environment variables");
    }

    const {
      pinecone,
      PINECONE_INDEX_NAME,
      VECTOR_DIMENSION,
      createEmbedding,
      hotelSnippets,
    } = await loadDependencies();

    await createIndexIfNotExists(
      pinecone,
      PINECONE_INDEX_NAME,
      VECTOR_DIMENSION,
    );

    const index = pinecone.index(PINECONE_INDEX_NAME);

    // I decided to use a batch size of 5 for seeding the snippets as I demonstrated batch processing in the architecture diagram.
    const batchSize = 5;
    const batches = [];

    for (let i = 0; i < hotelSnippets.length; i += batchSize) {
      batches.push(hotelSnippets.slice(i, i + batchSize));
    }

    for (let batchIndex = 0; batchIndex < batches.length; batchIndex++) {
      const batch = batches[batchIndex];

      const embeddings = await Promise.all(
        batch.map(async (snippet) => {
          const textToEmbed = `${snippet.topic}: ${snippet.response}`;
          const embedding = await createEmbedding(textToEmbed);
          return { snippet, embedding };
        }),
      );

      const vectors = embeddings.map(({ snippet, embedding }) => ({
        id: snippet.id,
        values: embedding,
        metadata: {
          topic: snippet.topic,
          response: snippet.response,
          category: snippet.category,
          usage_count: snippet.usage_count,
          keywords: snippet.keywords || [],
        },
      }));

      await index.upsert(vectors);

      if (batchIndex < batches.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }
  } catch (error) {
    process.exit(1);
  }
}

if (require.main === module) {
  seedSnippets()
    .then(() => {
      process.exit(0);
    })
    .catch((error) => {
      process.exit(1);
    });
}

export { seedSnippets };
