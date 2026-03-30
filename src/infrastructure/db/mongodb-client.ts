// Simple record store: Map<collection, Map<id, document>>
export type MongoDocument = Record<string, unknown> & { _id: string };

export class MongoClient {
  private store = new Map<string, Map<string, MongoDocument>>();

  private collection(name: string) {
    if (!this.store.has(name)) this.store.set(name, new Map());
    return this.store.get(name)!;
  }

  save(collection: string, doc: MongoDocument): MongoDocument {
    this.collection(collection).set(doc._id, doc);
    return doc;
  }

  findById(collection: string, id: string): MongoDocument | null {
    return this.collection(collection).get(id) ?? null;
  }

  deleteById(collection: string, id: string): null {
    this.collection(collection).delete(id);
    return null;
  }

  deleteOne(collection: string, doc: MongoDocument): null {
    return this.deleteById(collection, doc._id);
  }
}

// Singleton (one client shared across the app)
export const mongoClient = new MongoClient();
