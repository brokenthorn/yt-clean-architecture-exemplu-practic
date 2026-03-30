import { User } from "../../core/entities/user";
import { EntityId } from "../../core/shared/entity-id";
import {
  type IUserRepository,
  RepositoryError,
} from "../../core/use-cases/user-management/interfaces/IUserRepository";
import {
  MongoClient,
  type MongoDocument,
} from "../../infrastructure/db/mongodb-client";

const COLLECTION = "users";

function userToDoc(user: User): MongoDocument {
  return {
    _id: user.props.id.value,
    email: user.props.email,
    username: user.props.username,
    isActive: user.props.isActive,
  };
}

function docToUser(doc: MongoDocument): User {
  const id = new EntityId(doc._id as ReturnType<typeof crypto.randomUUID>);
  const result = User.make({
    id,
    email: doc["email"] as string,
    username: doc["username"] as string,
    isActive: doc["isActive"] as boolean,
  });
  // The document was validated when first saved, so this should never fail.
  return result as User;
}

export class MongoUserRepository implements IUserRepository {
  constructor(private readonly client: MongoClient) {}

  save(user: User): User | RepositoryError {
    const doc = userToDoc(user);
    const saved = this.client.save(COLLECTION, doc);
    return docToUser(saved);
  }

  findUserById(id: EntityId): User | null {
    const doc = this.client.findById(COLLECTION, id.value);
    if (!doc) return null;
    return docToUser(doc);
  }

  delete(user: User): null | RepositoryError {
    this.client.deleteOne(COLLECTION, userToDoc(user));
    return null;
  }

  deleteById(id: EntityId): null | RepositoryError {
    this.client.deleteById(COLLECTION, id.value);
    return null;
  }
}
