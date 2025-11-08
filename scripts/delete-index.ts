import { config } from "dotenv";
config({ path: ".env" });

async function deleteIndex() {
  try {
    const { pinecone, PINECONE_INDEX_NAME } = await import("../lib/pinecone");
    
    console.log(`🗑️  Deleting index: ${PINECONE_INDEX_NAME}`);
    await pinecone.deleteIndex(PINECONE_INDEX_NAME);
    console.log("✅ Index deleted successfully");
    
  } catch (error) {
    console.error("❌ Error deleting index:", error);
    process.exit(1);
  }
}

if (require.main === module) {
  deleteIndex()
    .then(() => {
      console.log("🏁 Index deletion completed");
      console.log("💡 You can now run 'npm run seed' to create a new index with correct dimensions");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Index deletion failed:", error);
      process.exit(1);
    });
}