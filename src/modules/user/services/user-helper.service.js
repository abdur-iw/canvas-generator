export class UserHelperService {
  toSafeUser = (user, { includeCreatedAt = false } = {}) => {
    const safeUser = { id: user.id, name: user.name, email: user.email };

    if (includeCreatedAt) {
      safeUser.createdAt = user.created_at;
    }

    return safeUser;
  };
}
